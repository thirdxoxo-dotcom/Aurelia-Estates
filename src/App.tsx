import { X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeroCarousel } from './components/HeroCarousel';
import { Navbar, type AppSection } from './components/Navbar';
import { NotificationDrawer } from './components/NotificationDrawer';
import { PortalWorkspace } from './components/PortalWorkspace';
import { PropertyCard } from './components/PropertyCard';
import { PropertyDetailsModal } from './components/PropertyDetailsModal';
import { PropertyMapExplorer } from './components/PropertyMapExplorer';
import { ScheduleModal } from './components/ScheduleModal';
import { SearchFilterBar } from './components/SearchFilterBar';
import { VirtualTourModal } from './components/VirtualTourModal';
import { AuthDataProvider, useAuthData } from './context/AuthDataContext';
import { ThemeLanguageProvider, useThemeLanguage } from './context/ThemeLanguageContext';
import type { PropertyFilter, PropertyListing } from './types/realestate';

const DEFAULT_FILTER: PropertyFilter = {
  searchQuery: '',
  propertyType: 'all',
  minPrice: 0,
  maxPrice: 0,
  minBeds: 0,
  virtualTourOnly: false,
  sortBy: 'featured',
};

function MainShell() {
  const { t } = useThemeLanguage();
  const {
    firebaseUser,
    properties,
    startOrOpenConversation,
    toast,
    dismissToast,
  } = useAuthData();

  const [activeView, setActiveView] = useState<'home' | 'portal'>('home');
  const [portalTab, setPortalTab] = useState<'client' | 'agent' | 'admin' | 'chat'>('client');
  const [activeConvId, setActiveConvId] = useState<string | null>(null);

  const [filter, setFilter] = useState<PropertyFilter>(DEFAULT_FILTER);
  const [selectedMapPropertyId, setSelectedMapPropertyId] = useState<string | null>(null);
  const [detailsPropertyId, setDetailsPropertyId] = useState<string | null>(null);
  const [tourPropertyId, setTourPropertyId] = useState<string | null>(null);
  const [schedulePropertyId, setSchedulePropertyId] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const selectedMapProperty = useMemo(
    () => properties.find((p) => p.id === selectedMapPropertyId) || null,
    [properties, selectedMapPropertyId]
  );
  const detailsProperty = useMemo(
    () => properties.find((p) => p.id === detailsPropertyId) || null,
    [properties, detailsPropertyId]
  );
  const tourProperty = useMemo(
    () => properties.find((p) => p.id === tourPropertyId) || null,
    [properties, tourPropertyId]
  );
  const scheduleProperty = useMemo(
    () => properties.find((p) => p.id === schedulePropertyId) || null,
    [properties, schedulePropertyId]
  );

  useEffect(() => {
    const onQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  const featuredEstates = useMemo(() => {
    const featured = properties.filter((p) => p.featured);
    return featured.length > 0 ? featured : properties.slice(0, 3);
  }, [properties]);

  const filteredProperties = useMemo(() => {
    const q = filter.searchQuery.trim().toLowerCase();
    const list = properties.filter((p) => {
      if (q) {
        const hay = `${p.title} ${p.locationLabel} ${p.city} ${p.country} ${p.propertyType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filter.propertyType !== 'all' && p.propertyType !== filter.propertyType) {
        return false;
      }
      if (filter.maxPrice > 0 && p.price > filter.maxPrice) {
        return false;
      }
      if (filter.minBeds > 0 && p.bedrooms < filter.minBeds) {
        return false;
      }
      if (filter.virtualTourOnly && !p.hasVirtualTour) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (filter.sortBy === 'price-desc') return b.price - a.price;
      if (filter.sortBy === 'price-asc') return a.price - b.price;
      if (filter.sortBy === 'sqft-desc') return b.sqft - a.sqft;
      return Number(b.featured) - Number(a.featured);
    });
  }, [properties, filter]);

  const handleNavigateSection = (section: AppSection) => {
    if (section === 'portal') {
      setPortalTab('client');
      setActiveView('portal');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActiveView('home');
    if (section === 'tours') {
      const target = featuredEstates[0] || properties[0];
      if (target) setTourPropertyId(target.id);
      return;
    }

    if (section === 'map') {
      window.setTimeout(() => {
        document.getElementById('map-explorer')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

    window.setTimeout(() => {
      document.getElementById('portfolio-grid')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleMessageAgent = async (property: PropertyListing) => {
    if (!firebaseUser) {
      setAuthModalOpen(true);
      return;
    }
    const convId = await startOrOpenConversation(property);
    if (convId) {
      setActiveConvId(convId);
      setPortalTab('chat');
      setActiveView('portal');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectOnMap = (property: PropertyListing) => {
    setSelectedMapPropertyId(property.id);
    setActiveView('home');
    window.setTimeout(() => {
      document.getElementById('map-explorer')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141413] dark:bg-[#0E0E0D] dark:text-[#F4F2ED] transition-colors">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        activeView={activeView}
        onNavigateSection={handleNavigateSection}
        onOpenAuth={() => setAuthModalOpen(true)}
        onToggleNotifications={() => setNotificationsOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'portal' ? (
          <PortalWorkspace
            key={portalTab}
            initialTab={portalTab}
            initialConversationId={activeConvId}
            onOpenAuth={() => setAuthModalOpen(true)}
            onLaunchTour={(prop) => setTourPropertyId(prop.id)}
            onBackToPortfolio={() => setActiveView('home')}
          />
        ) : (
          <>
            <HeroCarousel
              featuredEstates={featuredEstates}
              onOpenDetails={(prop) => setDetailsPropertyId(prop.id)}
              onLaunchTour={(prop) => setTourPropertyId(prop.id)}
              onMessageAgent={(prop) => void handleMessageAgent(prop)}
              onScheduleViewing={(prop) => setSchedulePropertyId(prop.id)}
            />

            {/* Integrated Search & Filtered Property Grid */}
            <section
              id="portfolio-grid"
              className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#9A7243] dark:text-[#C9A46C] mb-1">
                    {t.portfolio.eyebrow}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium">
                    {t.portfolio.heading}
                  </h2>
                </div>
              </div>

              <SearchFilterBar
                filter={filter}
                onChange={setFilter}
                onReset={() => setFilter(DEFAULT_FILTER)}
                resultCount={filteredProperties.length}
              />

              {filteredProperties.length === 0 ? (
                <div className="p-12 text-center border border-[#141413]/12 dark:border-[#F4F2ED]/12 rounded-xl bg-white dark:bg-[#171715]">
                  <p className="font-display text-2xl mb-2">
                    {t.portfolio.emptyMatch}
                  </p>
                  <button
                    type="button"
                    onClick={() => setFilter(DEFAULT_FILTER)}
                    className="mt-2 px-5 py-2.5 text-xs font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg cursor-pointer"
                  >
                    {t.search.resetFilters}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {filteredProperties.map((prop) => (
                    <PropertyCard
                      key={prop.id}
                      property={prop}
                      isSelected={selectedMapProperty?.id === prop.id}
                      onOpenDetails={(p) => setDetailsPropertyId(p.id)}
                      onSelectOnMap={handleSelectOnMap}
                      onLaunchTour={(p) => setTourPropertyId(p.id)}
                      onMessageAgent={(p) => void handleMessageAgent(p)}
                      onScheduleTour={(p) => setSchedulePropertyId(p.id)}
                      onRequireAuth={() => setAuthModalOpen(true)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Interactive Google Maps Location Explorer */}
            <PropertyMapExplorer
              properties={filteredProperties}
              selectedProperty={selectedMapProperty}
              onSelectProperty={(p) => setSelectedMapPropertyId(p ? p.id : null)}
              onOpenDetails={(prop) => setDetailsPropertyId(prop.id)}
              onLaunchTour={(prop) => setTourPropertyId(prop.id)}
              onMessageAgent={(prop) => void handleMessageAgent(prop)}
              onScheduleViewing={(prop) => setSchedulePropertyId(prop.id)}
            />
          </>
        )}
      </main>

      <Footer />

      {/* Modals & Drawers */}
      <PropertyDetailsModal
        property={detailsProperty}
        onClose={() => setDetailsPropertyId(null)}
        onLaunchTour={(prop) => setTourPropertyId(prop.id)}
        onMessageAgent={(prop) => void handleMessageAgent(prop)}
        onScheduleViewing={(prop) => setSchedulePropertyId(prop.id)}
        onSelectOnMap={handleSelectOnMap}
        onRequireAuth={() => setAuthModalOpen(true)}
      />

      <VirtualTourModal
        property={tourProperty}
        onClose={() => setTourPropertyId(null)}
        onMessageAgent={(prop) => void handleMessageAgent(prop)}
        onScheduleViewing={(prop) => setSchedulePropertyId(prop.id)}
      />

      <ScheduleModal
        property={scheduleProperty}
        onClose={() => setSchedulePropertyId(null)}
        onRequireAuth={() => {
          setSchedulePropertyId(null);
          setAuthModalOpen(true);
        }}
      />

      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />

      <NotificationDrawer
        open={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />

      {/* Live In-App Push Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] border border-white/15 dark:border-black/15 rounded-xl p-4 shadow-xl flex items-start justify-between gap-3"
        >
          <div>
            <p className="text-xs font-semibold text-[#C9A46C] dark:text-[#9A7243]">
              {toast.title}
            </p>
            <p className="text-xs mt-0.5 opacity-90">{toast.body}</p>
          </div>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="p-1 opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeLanguageProvider>
        <AuthDataProvider>
          <MainShell />
        </AuthDataProvider>
      </ThemeLanguageProvider>
    </ErrorBoundary>
  );
}
