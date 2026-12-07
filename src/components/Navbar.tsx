import { Bell, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuthData } from '../context/AuthDataContext';
import { useThemeLanguage } from '../context/ThemeLanguageContext';

export type AppSection = 'portfolio' | 'tours' | 'map' | 'portal';

interface NavbarProps {
  activeView: 'home' | 'portal';
  onNavigateSection: (section: AppSection) => void;
  onOpenAuth: () => void;
  onToggleNotifications: () => void;
}

export function Navbar({
  activeView,
  onNavigateSection,
  onOpenAuth,
  onToggleNotifications,
}: NavbarProps) {
  const { t } = useThemeLanguage();
  const { firebaseUser, userProfile, unreadCount } = useAuthData();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (section: AppSection) => {
    setMobileOpen(false);
    onNavigateSection(section);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#141413]/10 dark:border-[#F4F2ED]/10 bg-[#FAF9F6]/95 dark:bg-[#0E0E0D]/95 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('portfolio')}
          className="font-display text-2xl font-semibold tracking-tight text-[#141413] dark:text-[#F4F2ED] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Aurelia Estates
        </button>

        {/* Zone 2: 4 single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#141413]/75 dark:text-[#F4F2ED]/75"
        >
          <button
            type="button"
            onClick={() => handleNav('portfolio')}
            className="hover:text-[#141413] dark:hover:text-[#F4F2ED] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.explore}
          </button>
          <button
            type="button"
            onClick={() => handleNav('tours')}
            className="hover:text-[#141413] dark:hover:text-[#F4F2ED] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.virtualTours}
          </button>
          <button
            type="button"
            onClick={() => handleNav('map')}
            className="hover:text-[#141413] dark:hover:text-[#F4F2ED] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.mapView}
          </button>
          <button
            type="button"
            onClick={() => handleNav('portal')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:underline underline-offset-4 ${
              activeView === 'portal'
                ? 'text-[#9A7243] dark:text-[#C9A46C] font-semibold'
                : 'hover:text-[#141413] dark:hover:text-[#F4F2ED]'
            }`}
          >
            {t.nav.portal}
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {firebaseUser ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleNotifications}
                aria-label={t.dashboard.notificationsTitle}
                className="relative p-2.5 rounded-lg border border-[#141413]/12 dark:border-[#F4F2ED]/12 hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#9A7243] dark:bg-[#C9A46C] text-white dark:text-[#141413] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleNav('portal')}
                className="px-4 py-2 text-xs font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer max-w-[160px] truncate"
              >
                {userProfile?.displayName || t.nav.portal}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-5 py-2.5 text-xs font-semibold tracking-wide bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.signIn}
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#141413]/10 dark:border-[#F4F2ED]/10 px-4 py-4 space-y-2 bg-[#FAF9F6] dark:bg-[#0E0E0D]">
          <button
            type="button"
            onClick={() => handleNav('portfolio')}
            className="block w-full text-left py-2.5 px-3 text-sm font-medium rounded-lg hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5"
          >
            {t.nav.explore}
          </button>
          <button
            type="button"
            onClick={() => handleNav('tours')}
            className="block w-full text-left py-2.5 px-3 text-sm font-medium rounded-lg hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5"
          >
            {t.nav.virtualTours}
          </button>
          <button
            type="button"
            onClick={() => handleNav('map')}
            className="block w-full text-left py-2.5 px-3 text-sm font-medium rounded-lg hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5"
          >
            {t.nav.mapView}
          </button>
          <button
            type="button"
            onClick={() => handleNav('portal')}
            className="block w-full text-left py-2.5 px-3 text-sm font-medium rounded-lg hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5"
          >
            {t.nav.portal}
          </button>
        </div>
      )}
    </header>
  );
}
