import { ShieldCheck, X } from 'lucide-react';
import { useAuthData } from '../context/AuthDataContext';
import { useThemeLanguage } from '../context/ThemeLanguageContext';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const { t } = useThemeLanguage();
  const { signInWithGoogle, authError, clearAuthError, firebaseUser, userProfile, signOut } =
    useAuthData();

  if (!open) return null;

  const handleGoogleLogin = async () => {
    await signInWithGoogle();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.auth.title}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md bg-white dark:bg-[#171715] text-[#141413] dark:text-[#F4F2ED] border border-[#141413]/15 dark:border-[#F4F2ED]/15 rounded-2xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs text-[#9A7243] dark:text-[#C9A46C] font-medium mb-1">
              Aurelia Estates
            </p>
            <h2 className="font-display text-3xl font-medium">{t.auth.title}</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              clearAuthError();
              onClose();
            }}
            aria-label={t.common.close}
            className="p-2 rounded-lg hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#141413]/70 dark:text-[#F4F2ED]/70 leading-relaxed mb-6">
          {t.auth.subtitle}
        </p>

        {authError && (
          <div className="mb-4 p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-xs text-red-700 dark:text-red-300">
            {authError}
          </div>
        )}

        {firebaseUser ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#F3F1EC] dark:bg-[#22211E] border border-[#141413]/10 dark:border-[#F4F2ED]/10">
              <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 mb-1">
                {t.auth.signedInAs}
              </p>
              <p className="font-semibold text-sm">{userProfile?.displayName}</p>
              <p className="text-xs text-[#141413]/70 dark:text-[#F4F2ED]/70">
                {userProfile?.email} · {t.common.role}: {userProfile?.role}
              </p>
            </div>
            <button
              type="button"
              onClick={async () => {
                await signOut();
                onClose();
              }}
              className="w-full py-2.5 text-sm font-semibold border border-[#141413]/20 dark:border-[#F4F2ED]/20 rounded-lg hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 cursor-pointer"
            >
              {t.nav.signOut}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 text-sm font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z"
                />
              </svg>
              <span>{t.auth.googleButton}</span>
            </button>

            <div className="flex items-start gap-2.5 text-xs text-[#141413]/65 dark:text-[#F4F2ED]/65 pt-2">
              <ShieldCheck className="w-4 h-4 text-[#9A7243] dark:text-[#C9A46C] shrink-0 mt-0.5" />
              <span>{t.auth.emailNotice}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
