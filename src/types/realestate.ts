export type Locale = 'en' | 'tl' | 'ilo' | 'vis' | 'min';
export type UserRole = 'client' | 'agent' | 'admin';
export type PropertyType = 'villa' | 'penthouse' | 'chalet' | 'townhouse' | 'estate';
export type ListingStatus = 'active' | 'pending' | 'sold';
export type InquiryStatus = 'new' | 'contacted' | 'scheduled' | 'closed';

export interface TourHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  label: string;
  detail: string;
}

export interface TourRoom {
  id: string;
  name: string;
  dimensions: string;
  materials: string;
  imageUrl: string;
  hotspots: TourHotspot[];
}

export type AmenityCategory = 'wellness' | 'interior' | 'security' | 'grounds';

export interface AmenityGroup {
  category: AmenityCategory;
  items: string[];
}

export interface PropertyListing {
  id: string;
  title: string;
  locationLabel: string;
  city: string;
  country: string;
  price: number;
  propertyType: PropertyType;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lat: number;
  lng: number;
  status: ListingStatus;
  featured: boolean;
  hasVirtualTour: boolean;
  imageUrl: string;
  description: string;
  highlights: string[];
  amenities?: AmenityGroup[];
  agentId: string;
  agentName: string;
  isCuratedShowcase?: boolean;
  tourRooms?: TourRoom[];
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoUrl?: string;
  role: UserRole;
  preferredLang: Locale;
}

export interface SavedProperty {
  propertyId: string;
  userId: string;
  title: string;
  price: number;
  locationLabel: string;
  imageUrl: string;
}

export interface InquiryLead {
  id: string;
  propertyId: string;
  propertyTitle: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  agentId: string;
  inquiryType: 'tour' | 'inquiry';
  tourMode: 'in-person' | 'virtual';
  preferredDate: string;
  message: string;
  status: InquiryStatus;
  createdAtMs: number;
}

export interface Conversation {
  id: string;
  propertyId: string;
  propertyTitle: string;
  clientId: string;
  clientName: string;
  agentId: string;
  agentName: string;
  lastMessage: string;
  lastSenderId: string;
  updatedAtMs: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  createdAtMs: number;
}

export interface PushNotification {
  id: string;
  userId: string;
  actorId: string;
  title: string;
  body: string;
  category: 'message' | 'tour' | 'listing' | 'system';
  read: boolean;
  createdAtMs: number;
}

export interface PropertyFilter {
  searchQuery: string;
  propertyType: PropertyType | 'all';
  minPrice: number;
  maxPrice: number;
  minBeds: number;
  virtualTourOnly: boolean;
  sortBy: 'featured' | 'price-desc' | 'price-asc' | 'sqft-desc';
}
