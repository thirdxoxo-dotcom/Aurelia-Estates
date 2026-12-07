import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { BLUEPRINT_LIMITS, CURATED_PORTFOLIO } from '../data/curatedPortfolio';
import { getLocalizedProperty } from '../i18n/propertyTranslations';
import { useThemeLanguage } from './ThemeLanguageContext';
import type {
  ChatMessage,
  Conversation,
  InquiryLead,
  InquiryStatus,
  Locale,
  PropertyListing,
  PushNotification,
  SavedProperty,
  UserProfile,
  UserRole,
} from '../types/realestate';

interface ToastMessage {
  id: string;
  title: string;
  body: string;
}

interface CreateInquiryInput {
  property: PropertyListing;
  inquiryType: 'tour' | 'inquiry';
  tourMode: 'in-person' | 'virtual';
  preferredDate: string;
  message: string;
}

interface PropertyInput {
  title: string;
  locationLabel: string;
  city: string;
  country: string;
  price: number;
  propertyType: PropertyListing['propertyType'];
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lat: number;
  lng: number;
  status: PropertyListing['status'];
  featured: boolean;
  hasVirtualTour: boolean;
  imageUrl: string;
  description: string;
  highlights: string[];
}

interface AuthDataContextValue {
  authReady: boolean;
  firebaseUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  isAdmin: boolean;
  isAgent: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  authError: string | null;
  clearAuthError: () => void;

  properties: PropertyListing[];
  savedProperties: SavedProperty[];
  isPropertySaved: (propertyId: string) => boolean;
  toggleSaveProperty: (property: PropertyListing) => Promise<void>;

  inquiries: InquiryLead[];
  createInquiry: (input: CreateInquiryInput) => Promise<void>;
  updateInquiryStatus: (inquiry: InquiryLead, status: InquiryStatus) => Promise<void>;

  conversations: Conversation[];
  startOrOpenConversation: (property: PropertyListing, initialText?: string) => Promise<string | null>;
  sendMessage: (conversation: Conversation, text: string) => Promise<void>;
  subscribeMessages: (
    conversationId: string,
    onData: (messages: ChatMessage[]) => void
  ) => () => void;

  notifications: PushNotification[];
  unreadCount: number;
  markNotificationRead: (notificationId: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  browserPushPermission: NotificationPermission | 'unsupported';
  requestBrowserPush: () => Promise<void>;

  allUsers: UserProfile[];
  updateUserRole: (targetUser: UserProfile, newRole: UserRole) => Promise<void>;
  createListing: (input: PropertyInput) => Promise<void>;
  updateListing: (propertyId: string, existingProperty: PropertyListing, input: Partial<PropertyInput>) => Promise<void>;
  deleteListing: (propertyId: string) => Promise<void>;
  seedCuratedPortfolio: () => Promise<number>;
  subscribeNewsletter: (email: string) => Promise<void>;

  toast: ToastMessage | null;
  dismissToast: () => void;
  showToast: (title: string, body: string) => void;
}

const AuthDataContext = createContext<AuthDataContextValue | null>(null);

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  return cleaned.length > 0 ? cleaned : `id-${Date.now()}`;
}

function toMs(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (val && typeof val === 'object' && 'toMillis' in val && typeof (val as { toMillis: () => number }).toMillis === 'function') {
    return (val as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

export function AuthDataProvider({ children }: { children: ReactNode }) {
  const { locale, t } = useThemeLanguage();
  const localeRef = useRef<Locale>(locale);
  const tRef = useRef(t);
  useEffect(() => {
    localeRef.current = locale;
    tRef.current = t;
  }, [locale, t]);

  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const [firestoreProperties, setFirestoreProperties] = useState<PropertyListing[]>([]);
  const [savedProperties, setSavedProperties] = useState<SavedProperty[]>([]);
  const [inquiries, setInquiries] = useState<InquiryLead[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [notifications, setNotifications] = useState<PushNotification[]>([]);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const seenNotificationIdsRef = useRef<Record<string, boolean>>({});
  const [browserPushPermission, setBrowserPushPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return window.Notification.permission;
  });

  const showToast = useCallback((title: string, body: string) => {
    const id = `toast-${Date.now()}`;
    setToast({ id, title, body });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 4500);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);
  const clearAuthError = useCallback(() => setAuthError(null), []);

  // 1. Auth state listener & profile hydration
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (!user) {
        setUserProfile(null);
        setSavedProperties([]);
        setInquiries([]);
        setConversations([]);
        setNotifications([]);
        setAllUsers([]);
        setAuthReady(true);
        return;
      }

      const isBootstrap =
        user.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase() &&
        user.emailVerified;

      const activeLang = localeRef.current;
      const userRef = doc(db, 'users', user.uid);
      try {
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          const initialRole: UserRole = isBootstrap ? 'admin' : 'client';
          const payload = {
            uid: user.uid,
            displayName: (user.displayName || user.email?.split('@')[0] || 'Member').slice(0, 100),
            email: (user.email || 'member@aurelia.estates').slice(0, 160),
            photoUrl: (user.photoURL || '').slice(0, 500),
            role: initialRole,
            preferredLang: activeLang,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(userRef, payload);
          setUserProfile({
            uid: payload.uid,
            displayName: payload.displayName,
            email: payload.email,
            photoUrl: payload.photoUrl,
            role: initialRole,
            preferredLang: activeLang,
          });
        } else {
          const data = snap.data();
          const role = (isBootstrap ? 'admin' : data.role || 'client') as UserRole;
          const profile: UserProfile = {
            uid: user.uid,
            displayName: String(data.displayName || user.displayName || 'Member'),
            email: String(data.email || user.email || ''),
            photoUrl: typeof data.photoUrl === 'string' ? data.photoUrl : undefined,
            role,
            preferredLang: activeLang,
          };
          setUserProfile(profile);
          if (data.preferredLang !== activeLang) {
            void updateDoc(userRef, {
              preferredLang: activeLang,
              updatedAt: serverTimestamp(),
            }).catch(() => {});
          }
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `users/${user.uid}`);
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  // Persist user language preference whenever signed-in user switches language
  useEffect(() => {
    if (!authReady || !firebaseUser) return;
    setUserProfile((prev) => (prev ? { ...prev, preferredLang: locale } : prev));
    void updateDoc(doc(db, 'users', firebaseUser.uid), {
      preferredLang: locale,
      updatedAt: serverTimestamp(),
    }).catch(() => {});
  }, [authReady, firebaseUser, locale]);

  const isAdmin = useMemo(() => {
    if (!firebaseUser) return false;
    if (
      firebaseUser.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase() &&
      firebaseUser.emailVerified
    ) {
      return true;
    }
    return userProfile?.role === 'admin';
  }, [firebaseUser, userProfile?.role]);

  const isAgent = useMemo(() => {
    return isAdmin || userProfile?.role === 'agent';
  }, [isAdmin, userProfile?.role]);

  // 2. Public properties catalog live listener (bounded with limit 40)
  useEffect(() => {
    const q = query(collection(db, 'properties'), orderBy('createdAt', 'desc'), limit(40));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: PropertyListing[] = snapshot.docs.map((d) => {
          const data = d.data();
          const showcaseMatch = CURATED_PORTFOLIO.find((c) => c.id === d.id);
          return {
            id: d.id,
            title: String(data.title || ''),
            locationLabel: String(data.locationLabel || ''),
            city: String(data.city || ''),
            country: String(data.country || ''),
            price: Number(data.price || 0),
            propertyType: (data.propertyType || 'villa') as PropertyListing['propertyType'],
            bedrooms: Number(data.bedrooms || 0),
            bathrooms: Number(data.bathrooms || 0),
            sqft: Number(data.sqft || 0),
            lat: Number(data.lat || 0),
            lng: Number(data.lng || 0),
            status: (data.status || 'active') as PropertyListing['status'],
            featured: Boolean(data.featured),
            hasVirtualTour: Boolean(data.hasVirtualTour),
            imageUrl: String(data.imageUrl || ''),
            description: String(data.description || ''),
            highlights: Array.isArray(data.highlights) ? data.highlights.map(String) : [],
            agentId: String(data.agentId || ''),
            agentName: String(data.agentName || 'Aurelia Advisor'),
            tourRooms: showcaseMatch?.tourRooms,
          };
        });
        setFirestoreProperties(items);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'properties');
      }
    );
    return unsubscribe;
  }, []);

  // Merge Firestore properties with Curated Portfolio & localize for active language
  const properties = useMemo(() => {
    const firestoreById: Record<string, PropertyListing> = {};
    for (const p of firestoreProperties) {
      firestoreById[p.id] = p;
    }
    const merged: PropertyListing[] = [...firestoreProperties];
    for (const curated of CURATED_PORTFOLIO) {
      if (!firestoreById[curated.id]) {
        merged.push(curated);
      }
    }
    return merged.map((item) => getLocalizedProperty(item, locale));
  }, [firestoreProperties, locale]);

  // 3. Saved properties listener (gated on authReady + uid)
  const uid = firebaseUser?.uid;
  useEffect(() => {
    if (!authReady || !uid) return;
    const path = `users/${uid}/savedProperties`;
    const q = query(collection(db, path), orderBy('savedAt', 'desc'), limit(40));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setSavedProperties(
          snapshot.docs.map((d) => {
            const data = d.data();
            return {
              propertyId: String(data.propertyId || d.id),
              userId: String(data.userId || uid),
              title: String(data.title || ''),
              price: Number(data.price || 0),
              locationLabel: String(data.locationLabel || ''),
              imageUrl: String(data.imageUrl || ''),
            };
          })
        );
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, path);
      }
    );
    return unsubscribe;
  }, [authReady, uid]);

  // 4. Inquiries listener (scoped by role)
  useEffect(() => {
    if (!authReady || !uid) return;
    const q = isAdmin
      ? query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'), limit(50))
      : isAgent
        ? query(collection(db, 'inquiries'), where('agentId', '==', uid), limit(50))
        : query(collection(db, 'inquiries'), where('clientId', '==', uid), limit(50));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: InquiryLead[] = snapshot.docs
          .map((d) => {
            const data = d.data();
            return {
              id: d.id,
              propertyId: String(data.propertyId || ''),
              propertyTitle: String(data.propertyTitle || ''),
              clientId: String(data.clientId || ''),
              clientName: String(data.clientName || ''),
              clientEmail: String(data.clientEmail || ''),
              agentId: String(data.agentId || ''),
              inquiryType: (data.inquiryType || 'inquiry') as 'tour' | 'inquiry',
              tourMode: (data.tourMode || 'in-person') as 'in-person' | 'virtual',
              preferredDate: String(data.preferredDate || ''),
              message: String(data.message || ''),
              status: (data.status || 'new') as InquiryStatus,
              createdAtMs: toMs(data.createdAt),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setInquiries(items);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'inquiries');
      }
    );
    return unsubscribe;
  }, [authReady, uid, isAdmin, isAgent]);

  // 5. Conversations listener (scoped by role)
  useEffect(() => {
    if (!authReady || !uid) return;
    const q = isAdmin
      ? query(collection(db, 'conversations'), orderBy('updatedAt', 'desc'), limit(40))
      : isAgent
        ? query(collection(db, 'conversations'), where('agentId', '==', uid), limit(40))
        : query(collection(db, 'conversations'), where('clientId', '==', uid), limit(40));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: Conversation[] = snapshot.docs
          .map((d) => {
            const data = d.data();
            return {
              id: d.id,
              propertyId: String(data.propertyId || ''),
              propertyTitle: String(data.propertyTitle || ''),
              clientId: String(data.clientId || ''),
              clientName: String(data.clientName || ''),
              agentId: String(data.agentId || ''),
              agentName: String(data.agentName || ''),
              lastMessage: String(data.lastMessage || ''),
              lastSenderId: String(data.lastSenderId || ''),
              updatedAtMs: toMs(data.updatedAt),
            };
          })
          .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
        setConversations(items);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'conversations');
      }
    );
    return unsubscribe;
  }, [authReady, uid, isAdmin, isAgent]);

  // 6. Real-time push notifications listener
  useEffect(() => {
    if (!authReady || !uid) return;
    const q = query(collection(db, 'notifications'), where('userId', '==', uid), limit(25));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: PushNotification[] = snapshot.docs
          .map((d) => {
            const data = d.data();
            return {
              id: d.id,
              userId: String(data.userId || uid),
              actorId: String(data.actorId || ''),
              title: String(data.title || ''),
              body: String(data.body || ''),
              category: (data.category || 'system') as PushNotification['category'],
              read: Boolean(data.read),
              createdAtMs: toMs(data.createdAt),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);

        for (const n of list) {
          if (!seenNotificationIdsRef.current[n.id]) {
            seenNotificationIdsRef.current[n.id] = true;
            if (!n.read && Date.now() - n.createdAtMs < 15000) {
              showToast(n.title, n.body);
              if (
                typeof window !== 'undefined' &&
                'Notification' in window &&
                window.Notification.permission === 'granted'
              ) {
                try {
                  new window.Notification(n.title, { body: n.body });
                } catch {
                  // Ignore Notification constructor errors in restricted frames
                }
              }
            }
          }
        }
        setNotifications(list);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'notifications');
      }
    );
    return unsubscribe;
  }, [authReady, uid, showToast]);

  // 7. Admin user list fetch (one-time load when admin is active)
  useEffect(() => {
    if (!authReady || !uid || !isAdmin) return;
    let active = true;
    (async () => {
      try {
        const snap = await getDocs(query(collection(db, 'users'), limit(50)));
        if (!active) return;
        setAllUsers(
          snap.docs.map((d) => {
            const data = d.data();
            return {
              uid: d.id,
              displayName: String(data.displayName || 'Member'),
              email: String(data.email || ''),
              photoUrl: typeof data.photoUrl === 'string' ? data.photoUrl : undefined,
              role: (data.role || 'client') as UserRole,
              preferredLang: (data.preferredLang || 'en') as Locale,
            };
          })
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'users');
      }
    })();
    return () => {
      active = false;
    };
  }, [authReady, uid, isAdmin]);

  // --- Auth actions ---
  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      showToast(tRef.current.toasts.welcomeTitle, tRef.current.toasts.welcomeBody);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to complete Google sign-in.';
      setAuthError(msg);
    }
  }, [showToast]);

  const signOut = useCallback(async () => {
    try {
      await firebaseSignOut(auth);
      showToast(tRef.current.toasts.signedOutTitle, tRef.current.toasts.signedOutBody);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-out failed.');
    }
  }, [showToast]);

  // --- Saved properties ---
  const isPropertySaved = useCallback(
    (propertyId: string) => savedProperties.some((s) => s.propertyId === propertyId),
    [savedProperties]
  );

  const toggleSaveProperty = useCallback(
    async (property: PropertyListing) => {
      if (!firebaseUser) return;
      const path = `users/${firebaseUser.uid}/savedProperties`;
      const docRef = doc(db, path, property.id);
      const exists = savedProperties.some((s) => s.propertyId === property.id);
      try {
        if (exists) {
          await deleteDoc(docRef);
          showToast(tRef.current.toasts.removedSaved, property.title);
        } else {
          await setDoc(docRef, {
            propertyId: property.id,
            userId: firebaseUser.uid,
            title: property.title.slice(0, BLUEPRINT_LIMITS.titleMax),
            price: property.price,
            locationLabel: property.locationLabel.slice(0, BLUEPRINT_LIMITS.locationMax),
            imageUrl: property.imageUrl.slice(0, 500),
            savedAt: serverTimestamp(),
          });
          showToast(tRef.current.toasts.residenceSaved, property.title);
        }
      } catch (err) {
        handleFirestoreError(err, exists ? OperationType.DELETE : OperationType.CREATE, `${path}/${property.id}`);
      }
    },
    [firebaseUser, savedProperties, showToast]
  );

  // --- Push notification helper ---
  const emitNotification = useCallback(
    async (
      targetUserId: string,
      title: string,
      body: string,
      category: PushNotification['category']
    ) => {
      if (!firebaseUser || !BLUEPRINT_LIMITS.idPattern.test(targetUserId)) return;
      const notifId = `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      try {
        await setDoc(doc(db, 'notifications', notifId), {
          userId: targetUserId,
          actorId: firebaseUser.uid,
          title: title.slice(0, 120),
          body: body.slice(0, 300),
          category,
          read: false,
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `notifications/${notifId}`);
      }
    },
    [firebaseUser]
  );

  // --- Inquiries & Tours ---
  const createInquiry = useCallback(
    async (input: CreateInquiryInput) => {
      if (!firebaseUser || !userProfile) return;
      const inquiryId = `inq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const cleanMessage = input.message.trim().slice(0, BLUEPRINT_LIMITS.messageMax);
      if (!cleanMessage) return;

      try {
        await setDoc(doc(db, 'inquiries', inquiryId), {
          propertyId: input.property.id,
          propertyTitle: input.property.title.slice(0, BLUEPRINT_LIMITS.titleMax),
          clientId: firebaseUser.uid,
          clientName: userProfile.displayName.slice(0, 100),
          clientEmail: userProfile.email.slice(0, 160),
          agentId: input.property.agentId,
          inquiryType: input.inquiryType,
          tourMode: input.tourMode,
          preferredDate: input.preferredDate.slice(0, 40),
          message: cleanMessage,
          status: 'new',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        await emitNotification(
          firebaseUser.uid,
          input.inquiryType === 'tour'
            ? tRef.current.toasts.viewingConfirmed
            : tRef.current.toasts.inquirySent,
          `${input.property.title} — ${input.preferredDate || 'Flexible timing'}`,
          'tour'
        );

        if (input.property.agentId !== firebaseUser.uid) {
          await emitNotification(
            input.property.agentId,
            input.inquiryType === 'tour'
              ? tRef.current.toasts.viewingConfirmed
              : tRef.current.toasts.inquirySent,
            `${userProfile.displayName} — ${input.property.title}`,
            'tour'
          );
        }

        showToast(
          input.inquiryType === 'tour'
            ? tRef.current.toasts.viewingScheduled
            : tRef.current.toasts.inquiryDelivered,
          `${input.property.title} — ${input.property.agentName}`
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `inquiries/${inquiryId}`);
      }
    },
    [firebaseUser, userProfile, emitNotification, showToast]
  );

  const updateInquiryStatus = useCallback(
    async (inquiry: InquiryLead, status: InquiryStatus) => {
      if (!firebaseUser) return;
      try {
        await updateDoc(doc(db, 'inquiries', inquiry.id), {
          status,
          updatedAt: serverTimestamp(),
        });
        await emitNotification(
          inquiry.clientId,
          tRef.current.toasts.leadUpdated,
          `${inquiry.propertyTitle} → ${status}`,
          'tour'
        );
        showToast(tRef.current.toasts.leadUpdated, `${inquiry.propertyTitle} → ${status}`);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `inquiries/${inquiry.id}`);
      }
    },
    [firebaseUser, emitNotification, showToast]
  );

  // --- Messaging & Chat ---
  const startOrOpenConversation = useCallback(
    async (property: PropertyListing, initialText?: string): Promise<string | null> => {
      if (!firebaseUser || !userProfile) return null;
      const existing = conversations.find(
        (c) =>
          c.propertyId === property.id &&
          c.clientId === firebaseUser.uid &&
          c.agentId === property.agentId
      );
      if (existing) {
        if (initialText?.trim()) {
          await sendMessage(existing, initialText.trim());
        }
        return existing.id;
      }

      const convId = sanitizeId(`conv-${property.id}-${firebaseUser.uid.slice(0, 12)}`);
      const msgPreview = (initialText?.trim() || `Inquiry regarding ${property.title}`).slice(0, 500);
      try {
        await setDoc(doc(db, 'conversations', convId), {
          propertyId: property.id,
          propertyTitle: property.title.slice(0, BLUEPRINT_LIMITS.titleMax),
          clientId: firebaseUser.uid,
          clientName: userProfile.displayName.slice(0, 100),
          agentId: property.agentId,
          agentName: property.agentName.slice(0, 100),
          lastMessage: msgPreview,
          lastSenderId: firebaseUser.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const msgId = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        await setDoc(doc(db, `conversations/${convId}/messages`, msgId), {
          senderId: firebaseUser.uid,
          senderName: userProfile.displayName.slice(0, 100),
          senderRole: userProfile.role,
          text: msgPreview,
          createdAt: serverTimestamp(),
        });

        await emitNotification(
          property.agentId !== firebaseUser.uid ? property.agentId : firebaseUser.uid,
          `Message on ${property.title}`,
          msgPreview.slice(0, 120),
          'message'
        );

        return convId;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `conversations/${convId}`);
      }
    },
    [firebaseUser, userProfile, conversations, emitNotification]
  );

  const sendMessage = useCallback(
    async (conversation: Conversation, text: string) => {
      if (!firebaseUser || !userProfile) return;
      const clean = text.trim().slice(0, BLUEPRINT_LIMITS.messageMax);
      if (!clean) return;
      const msgId = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      try {
        await setDoc(doc(db, `conversations/${conversation.id}/messages`, msgId), {
          senderId: firebaseUser.uid,
          senderName: userProfile.displayName.slice(0, 100),
          senderRole: userProfile.role,
          text: clean,
          createdAt: serverTimestamp(),
        });
        await updateDoc(doc(db, 'conversations', conversation.id), {
          lastMessage: clean.slice(0, 500),
          lastSenderId: firebaseUser.uid,
          updatedAt: serverTimestamp(),
        });

        const recipientId =
          firebaseUser.uid === conversation.clientId
            ? conversation.agentId
            : conversation.clientId;
        await emitNotification(
          recipientId,
          `New message · ${conversation.propertyTitle}`,
          `${userProfile.displayName}: ${clean.slice(0, 120)}`,
          'message'
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `conversations/${conversation.id}/messages/${msgId}`);
      }
    },
    [firebaseUser, userProfile, emitNotification]
  );

  const subscribeMessages = useCallback(
    (conversationId: string, onData: (messages: ChatMessage[]) => void) => {
      const path = `conversations/${conversationId}/messages`;
      const q = query(collection(db, path), orderBy('createdAt', 'asc'), limit(100));
      return onSnapshot(
        q,
        (snapshot) => {
          onData(
            snapshot.docs.map((d) => {
              const data = d.data();
              return {
                id: d.id,
                senderId: String(data.senderId || ''),
                senderName: String(data.senderName || ''),
                senderRole: (data.senderRole || 'client') as UserRole,
                text: String(data.text || ''),
                createdAtMs: toMs(data.createdAt),
              };
            })
          );
        },
        (err) => {
          handleFirestoreError(err, OperationType.LIST, path);
        }
      );
    },
    []
  );

  // --- Notifications ---
  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const markNotificationRead = useCallback(async (notificationId: string) => {
    try {
      await updateDoc(doc(db, 'notifications', notificationId), { read: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `notifications/${notificationId}`);
    }
  }, []);

  const markAllNotificationsRead = useCallback(async () => {
    const unread = notifications.filter((n) => !n.read);
    if (unread.length === 0) return;
    try {
      const batch = writeBatch(db);
      for (const n of unread.slice(0, 25)) {
        batch.update(doc(db, 'notifications', n.id), { read: true });
      }
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, 'notifications');
    }
  }, [notifications]);

  const requestBrowserPush = useCallback(async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    const perm = await window.Notification.requestPermission();
    setBrowserPushPermission(perm);
    if (perm === 'granted') {
      showToast(tRef.current.toasts.desktopPushTitle, tRef.current.toasts.desktopPushBody);
    }
  }, [showToast]);

  // --- Admin & Agent Property Management ---
  const createListing = useCallback(
    async (input: PropertyInput) => {
      if (!firebaseUser || !userProfile) return;
      const propertyId = sanitizeId(`prop-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`);
      try {
        await setDoc(doc(db, 'properties', propertyId), {
          title: input.title.trim().slice(0, BLUEPRINT_LIMITS.titleMax),
          locationLabel: input.locationLabel.trim().slice(0, BLUEPRINT_LIMITS.locationMax),
          city: input.city.trim().slice(0, BLUEPRINT_LIMITS.cityMax),
          country: input.country.trim().slice(0, BLUEPRINT_LIMITS.countryMax),
          price: Math.max(100000, Number(input.price)),
          propertyType: input.propertyType,
          bedrooms: Math.max(0, Math.min(50, Number(input.bedrooms))),
          bathrooms: Math.max(0, Math.min(50, Number(input.bathrooms))),
          sqft: Math.max(100, Math.min(200000, Number(input.sqft))),
          lat: Number(input.lat),
          lng: Number(input.lng),
          status: input.status,
          featured: isAdmin ? Boolean(input.featured) : false,
          hasVirtualTour: Boolean(input.hasVirtualTour),
          imageUrl: input.imageUrl.trim().slice(0, 500),
          description: input.description.trim().slice(0, BLUEPRINT_LIMITS.descriptionMax),
          highlights: input.highlights.slice(0, 6).map((h) => h.trim().slice(0, 80)),
          agentId: firebaseUser.uid,
          agentName: userProfile.displayName.slice(0, 100),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        showToast(tRef.current.toasts.residencePublished, input.title);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `properties/${propertyId}`);
      }
    },
    [firebaseUser, userProfile, isAdmin, showToast]
  );

  const updateListing = useCallback(
    async (propertyId: string, existingProperty: PropertyListing, input: Partial<PropertyInput>) => {
      try {
        const merged = {
          title: (input.title ?? existingProperty.title).trim().slice(0, BLUEPRINT_LIMITS.titleMax),
          locationLabel: (input.locationLabel ?? existingProperty.locationLabel).trim().slice(0, BLUEPRINT_LIMITS.locationMax),
          city: (input.city ?? existingProperty.city).trim().slice(0, BLUEPRINT_LIMITS.cityMax),
          country: (input.country ?? existingProperty.country).trim().slice(0, BLUEPRINT_LIMITS.countryMax),
          price: Number(input.price ?? existingProperty.price),
          propertyType: input.propertyType ?? existingProperty.propertyType,
          bedrooms: Number(input.bedrooms ?? existingProperty.bedrooms),
          bathrooms: Number(input.bathrooms ?? existingProperty.bathrooms),
          sqft: Number(input.sqft ?? existingProperty.sqft),
          lat: Number(input.lat ?? existingProperty.lat),
          lng: Number(input.lng ?? existingProperty.lng),
          status: input.status ?? existingProperty.status,
          featured: isAdmin ? Boolean(input.featured ?? existingProperty.featured) : existingProperty.featured,
          hasVirtualTour: Boolean(input.hasVirtualTour ?? existingProperty.hasVirtualTour),
          imageUrl: (input.imageUrl ?? existingProperty.imageUrl).trim().slice(0, 500),
          description: (input.description ?? existingProperty.description).trim().slice(0, BLUEPRINT_LIMITS.descriptionMax),
          highlights: (input.highlights ?? existingProperty.highlights).slice(0, 6),
          updatedAt: serverTimestamp(),
        };
        await updateDoc(doc(db, 'properties', propertyId), merged);
        showToast(tRef.current.toasts.residenceUpdated, merged.title);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `properties/${propertyId}`);
      }
    },
    [isAdmin, showToast]
  );

  const deleteListing = useCallback(
    async (propertyId: string) => {
      try {
        await deleteDoc(doc(db, 'properties', propertyId));
        showToast(tRef.current.toasts.residenceRemoved, tRef.current.toasts.residenceRemovedBody);
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `properties/${propertyId}`);
      }
    },
    [showToast]
  );

  const seedCuratedPortfolio = useCallback(async (): Promise<number> => {
    if (!firebaseUser || !isAdmin) return 0;
    let written = 0;
    try {
      const batch = writeBatch(db);
      for (const item of CURATED_PORTFOLIO) {
        const ref = doc(db, 'properties', item.id);
        const snap = await getDoc(ref);
        if (!snap.exists()) {
          batch.set(ref, {
            title: item.title,
            locationLabel: item.locationLabel,
            city: item.city,
            country: item.country,
            price: item.price,
            propertyType: item.propertyType,
            bedrooms: item.bedrooms,
            bathrooms: item.bathrooms,
            sqft: item.sqft,
            lat: item.lat,
            lng: item.lng,
            status: item.status,
            featured: item.featured,
            hasVirtualTour: item.hasVirtualTour,
            imageUrl: item.imageUrl,
            description: item.description,
            highlights: item.highlights,
            agentId: firebaseUser.uid,
            agentName: item.agentName,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          written += 1;
        }
      }
      if (written > 0) {
        await batch.commit();
        showToast('Portfolio Published', `${written} showcase estates synced to Firestore.`);
      } else {
        showToast('Portfolio Up to Date', 'All curated residences are already stored in Firestore.');
      }
      return written;
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'properties');
    }
  }, [firebaseUser, isAdmin, showToast]);

  const updateUserRole = useCallback(
    async (targetUser: UserProfile, newRole: UserRole) => {
      if (!isAdmin) return;
      try {
        await updateDoc(doc(db, 'users', targetUser.uid), {
          role: newRole,
          updatedAt: serverTimestamp(),
        });
        if (newRole === 'admin') {
          await setDoc(doc(db, 'admins', targetUser.uid), {
            uid: targetUser.uid,
            email: targetUser.email,
            grantedAt: serverTimestamp(),
          });
        }
        if (newRole === 'agent') {
          await setDoc(doc(db, 'agents', targetUser.uid), {
            uid: targetUser.uid,
            displayName: targetUser.displayName,
            title: 'Private Estate Advisor',
            region: 'Global Portfolio',
            photoUrl: targetUser.photoUrl || '',
            createdAt: serverTimestamp(),
          });
        }
        setAllUsers((prev) =>
          prev.map((u) => (u.uid === targetUser.uid ? { ...u, role: newRole } : u))
        );
        showToast('Permissions Updated', `${targetUser.displayName} is now ${newRole}.`);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${targetUser.uid}`);
      }
    },
    [isAdmin, showToast]
  );

  const subscribeNewsletter = useCallback(
    async (email: string) => {
      const trimmed = email.trim().toLowerCase().slice(0, 160);
      if (!BLUEPRINT_LIMITS.emailPattern.test(trimmed)) {
        throw new Error(tRef.current.toasts.invalidEmail);
      }
      const subId = sanitizeId(trimmed.replace(/[@.]/g, '-'));
      try {
        await setDoc(doc(db, 'newsletterSubscribers', subId), {
          email: trimmed,
          locale,
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `newsletterSubscribers/${subId}`);
      }
    },
    [locale]
  );

  return (
    <AuthDataContext.Provider
      value={{
        authReady,
        firebaseUser,
        userProfile,
        isAdmin,
        isAgent,
        signInWithGoogle,
        signOut,
        authError,
        clearAuthError,
        properties,
        savedProperties,
        isPropertySaved,
        toggleSaveProperty,
        inquiries,
        createInquiry,
        updateInquiryStatus,
        conversations,
        startOrOpenConversation,
        sendMessage,
        subscribeMessages,
        notifications,
        unreadCount,
        markNotificationRead,
        markAllNotificationsRead,
        browserPushPermission,
        requestBrowserPush,
        allUsers,
        updateUserRole,
        createListing,
        updateListing,
        deleteListing,
        seedCuratedPortfolio,
        subscribeNewsletter,
        toast,
        dismissToast,
        showToast,
      }}
    >
      {children}
    </AuthDataContext.Provider>
  );
}

export function useAuthData() {
  const ctx = useContext(AuthDataContext);
  if (!ctx) {
    throw new Error('useAuthData must be used within AuthDataProvider');
  }
  return ctx;
}
