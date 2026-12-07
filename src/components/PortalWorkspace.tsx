import {
  BarChart3,
  Building2,
  Compass,
  Globe,
  LayoutDashboard,
  MessageSquare,
  Plus,
  Shield,
  Trash2,
  Users,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { ASSET_IMAGES, formatCurrency } from '../data/curatedPortfolio';
import { LOCALE_LABELS } from '../i18n/translations';
import { useAuthData } from '../context/AuthDataContext';
import { useThemeLanguage } from '../context/ThemeLanguageContext';
import type {
  InquiryStatus,
  ListingStatus,
  Locale,
  PropertyListing,
  PropertyType,
  UserRole,
} from '../types/realestate';
import { AnalyticsView } from './AnalyticsView';
import { ChatPanel } from './ChatPanel';

type PortalTab = 'client' | 'agent' | 'admin' | 'chat';

interface PortalWorkspaceProps {
  initialTab?: PortalTab;
  initialConversationId?: string | null;
  onOpenAuth: () => void;
  onLaunchTour: (property: PropertyListing) => void;
  onBackToPortfolio: () => void;
}

export function PortalWorkspace({
  initialTab = 'client',
  initialConversationId,
  onOpenAuth,
  onLaunchTour,
  onBackToPortfolio,
}: PortalWorkspaceProps) {
  const { locale, setLocale, t } = useThemeLanguage();
  const {
    firebaseUser,
    userProfile,
    isAdmin,
    isAgent,
    properties,
    savedProperties,
    toggleSaveProperty,
    inquiries,
    updateInquiryStatus,
    allUsers,
    updateUserRole,
    createListing,
    updateListing,
    deleteListing,
    seedCuratedPortfolio,
  } = useAuthData();

  const [activeTab, setActiveTab] = useState<PortalTab>(initialTab);
  const [showCreateForm, setShowCreateForm] = useState(false);

  // New Listing Form State
  const [title, setTitle] = useState('');
  const [city, setCity] = useState('Makati');
  const [country, setCountry] = useState('Philippines');
  const [price, setPrice] = useState('185000000');
  const [propertyType, setPropertyType] = useState<PropertyType>('villa');
  const [bedrooms, setBedrooms] = useState('5');
  const [bathrooms, setBathrooms] = useState('6');
  const [sqft, setSqft] = useState('6200');
  const [lat, setLat] = useState('14.5547');
  const [lng, setLng] = useState('121.0244');
  const [imageUrl, setImageUrl] = useState<string>(ASSET_IMAGES.limestoneEstate);
  const [description, setDescription] = useState('');
  const [selectedAmenityIndices, setSelectedAmenityIndices] = useState<number[]>([0, 1, 2]);
  const [submittingListing, setSubmittingListing] = useState(false);

  if (!firebaseUser) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-8 py-20 text-center">
        <div className="p-8 sm:p-12 rounded-2xl bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12">
          <Shield className="w-10 h-10 mx-auto text-[#9A7243] dark:text-[#C9A46C] mb-4" />
          <h2 className="font-display text-3xl sm:text-4xl font-medium mb-3">
            {t.auth.title}
          </h2>
          <p className="text-sm text-[#141413]/70 dark:text-[#F4F2ED]/70 max-w-md mx-auto mb-6">
            {t.auth.subtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-6 py-3 text-sm font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg hover:opacity-90 cursor-pointer"
            >
              {t.nav.signIn}
            </button>
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="px-6 py-3 text-sm font-medium border border-[#141413]/20 dark:border-[#F4F2ED]/20 rounded-lg hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 cursor-pointer"
            >
              {t.portfolio.returnToPortfolio}
            </button>
          </div>
        </div>
      </section>
    );
  }

  const handleCreateSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmittingListing(true);
    try {
      await createListing({
        title,
        locationLabel: `${city}, ${country}`,
        city,
        country,
        price: Number(price),
        propertyType,
        bedrooms: Number(bedrooms),
        bathrooms: Number(bathrooms),
        sqft: Number(sqft),
        lat: Number(lat),
        lng: Number(lng),
        status: 'active',
        featured: false,
        hasVirtualTour: true,
        imageUrl,
        description:
          description.trim() ||
          'Architectural residence featuring natural stone finishes and floor-to-ceiling glazing.',
        highlights:
          selectedAmenityIndices.length > 0
            ? selectedAmenityIndices
                .slice(0, 6)
                .map((idx) => t.dashboard.amenityPresets[idx])
                .filter(Boolean)
            : [t.dashboard.amenityPresets[0], t.dashboard.amenityPresets[1]],
      });
      setTitle('');
      setCity('Makati');
      setCountry('Philippines');
      setDescription('');
      setSelectedAmenityIndices([0, 1, 2]);
      setShowCreateForm(false);
    } finally {
      setSubmittingListing(false);
    }
  };

  const toggleAmenityPreset = (index: number) => {
    setSelectedAmenityIndices((prev) => {
      if (prev.includes(index)) {
        return prev.filter((item) => item !== index);
      }
      if (prev.length >= 6) return prev;
      return [...prev, index];
    });
  };

  const agentManagedListings = isAdmin
    ? properties
    : properties.filter((p) => p.agentId === firebaseUser.uid);

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
      {/* Workspace Header & Sidebar Navigation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3 space-y-4">
          <div className="p-5 rounded-xl bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12 space-y-3">
            <div>
              <p className="text-xs text-[#9A7243] dark:text-[#C9A46C] font-medium mb-1">
                {t.dashboard.workspaceAccount}
              </p>
              <p className="font-display text-2xl font-medium truncate">
                {userProfile?.displayName}
              </p>
              <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 truncate">
                {userProfile?.email} · {t.common.role}: {userProfile?.role}
              </p>
            </div>
            <div className="pt-3 border-t border-[#141413]/10 dark:border-[#F4F2ED]/10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#141413]/70 dark:text-[#F4F2ED]/70">
                <Globe className="w-3.5 h-3.5 text-[#9A7243] dark:text-[#C9A46C]" />
                <span>{t.dashboard.colLocale}</span>
              </span>
              <select
                aria-label={t.dashboard.colLocale}
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="px-2.5 py-1 text-xs font-medium rounded-md border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] cursor-pointer"
              >
                {(Object.keys(LOCALE_LABELS) as Locale[]).map((code) => (
                  <option key={code} value={code}>
                    {LOCALE_LABELS[code]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <nav className="p-2 rounded-xl bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12 space-y-1">
            <button
              type="button"
              onClick={() => setActiveTab('client')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                activeTab === 'client'
                  ? 'bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413]'
                  : 'hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>{t.dashboard.clientTab}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413]'
                  : 'hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.dashboard.chatTab}</span>
            </button>

            {isAgent && (
              <button
                type="button"
                onClick={() => setActiveTab('agent')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'agent'
                    ? 'bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413]'
                    : 'hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>{t.dashboard.agentTab}</span>
              </button>
            )}

            {isAdmin && (
              <button
                type="button"
                onClick={() => setActiveTab('admin')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'admin'
                    ? 'bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413]'
                    : 'hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>{t.dashboard.adminTab}</span>
              </button>
            )}
          </nav>
        </aside>

        {/* Main Viewport */}
        <div className="lg:col-span-9 space-y-8">
          {activeTab === 'client' && (
            <>
              <div>
                <h2 className="font-display text-3xl font-medium mb-4">
                  {t.dashboard.savedEstates}
                </h2>
                {savedProperties.length === 0 ? (
                  <div className="p-8 rounded-xl bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12 text-center">
                    <p className="text-sm text-[#141413]/65 dark:text-[#F4F2ED]/65 mb-4">
                      {t.dashboard.noSavedText}
                    </p>
                    <button
                      type="button"
                      onClick={onBackToPortfolio}
                      className="px-4 py-2 text-xs font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg cursor-pointer"
                    >
                      {t.portfolio.browsePortfolio}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {savedProperties.map((sp) => {
                      const fullProp = properties.find((p) => p.id === sp.propertyId);
                      return (
                        <div
                          key={sp.propertyId}
                          className="p-4 rounded-xl bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12 flex items-center gap-4"
                        >
                          <img
                            src={sp.imageUrl}
                            alt={sp.title}
                            referrerPolicy="no-referrer"
                            className="w-20 h-20 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 truncate">
                              {sp.locationLabel}
                            </p>
                            <h3 className="font-display text-xl font-medium truncate">
                              {sp.title}
                            </h3>
                            <p className="font-mono text-xs text-[#9A7243] dark:text-[#C9A46C] tabular-nums">
                              {formatCurrency(sp.price, locale)}
                            </p>
                            <div className="flex items-center gap-3 mt-2">
                              {fullProp && (
                                <button
                                  type="button"
                                  onClick={() => onLaunchTour(fullProp)}
                                  className="inline-flex items-center gap-1 text-xs font-semibold hover:underline cursor-pointer"
                                >
                                  <Compass className="w-3.5 h-3.5" />
                                  <span>{t.common.tour}</span>
                                </button>
                              )}
                              {fullProp && (
                                <button
                                  type="button"
                                  onClick={() => void toggleSaveProperty(fullProp)}
                                  className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 hover:text-red-600 cursor-pointer"
                                >
                                  {t.common.remove}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <h2 className="font-display text-3xl font-medium mb-4">
                  {t.dashboard.myInquiries}
                </h2>
                <div className="border border-[#141413]/12 dark:border-[#F4F2ED]/12 rounded-xl overflow-hidden bg-white dark:bg-[#171715]">
                  {inquiries.length === 0 ? (
                    <div className="p-8 text-center text-sm text-[#141413]/65 dark:text-[#F4F2ED]/65">
                      {t.dashboard.noInquiriesText}
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="border-b border-[#141413]/10 dark:border-[#F4F2ED]/10 text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60">
                          <tr>
                            <th className="py-3 px-4 font-medium">{t.dashboard.colResidence}</th>
                            <th className="py-3 px-4 font-medium">{t.dashboard.colMode}</th>
                            <th className="py-3 px-4 font-medium">{t.dashboard.colDate}</th>
                            <th className="py-3 px-4 font-medium">{t.dashboard.colStatus}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#141413]/8 dark:divide-[#F4F2ED]/8">
                          {inquiries.map((inq) => (
                            <tr key={inq.id}>
                              <td className="py-3 px-4 font-medium">{inq.propertyTitle}</td>
                              <td className="py-3 px-4 text-xs">
                                {inq.tourMode === 'virtual'
                                  ? t.schedule.liveVirtual
                                  : t.schedule.inPerson}
                              </td>
                              <td className="py-3 px-4 font-mono text-xs tabular-nums">
                                {inq.preferredDate}
                              </td>
                              <td className="py-3 px-4 text-xs font-semibold text-[#9A7243] dark:text-[#C9A46C]">
                                {inq.status === 'new'
                                  ? t.analytics.stageNew
                                  : inq.status === 'contacted'
                                    ? t.analytics.stageContacted
                                    : inq.status === 'scheduled'
                                      ? t.analytics.stageScheduled
                                      : t.analytics.stageClosed}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === 'chat' && (
            <ChatPanel initialConversationId={initialConversationId} />
          )}

          {activeTab === 'agent' && isAgent && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-3xl font-medium">
                  {t.dashboard.leadPipeline}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowCreateForm((v) => !v)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg hover:opacity-90 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.dashboard.createListing}</span>
                </button>
              </div>

              {showCreateForm && (
                <form
                  onSubmit={handleCreateSubmit}
                  className="p-6 rounded-xl bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12 space-y-4"
                >
                  <h3 className="font-display text-2xl font-medium">
                    {t.dashboard.publishFormTitle}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <input
                      required
                      minLength={3}
                      maxLength={140}
                      placeholder={t.dashboard.phTitle}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D]"
                    />
                    <input
                      required
                      minLength={2}
                      maxLength={80}
                      placeholder={t.dashboard.phCity}
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D]"
                    />
                    <input
                      required
                      minLength={2}
                      maxLength={80}
                      placeholder={t.dashboard.phCountry}
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D]"
                    />
                    <input
                      required
                      type="number"
                      min={500000}
                      placeholder={t.dashboard.phPrice}
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] font-mono tabular-nums"
                    />
                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                      className="px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D]"
                    >
                      <option value="villa">{t.search.villa}</option>
                      <option value="penthouse">{t.search.penthouse}</option>
                      <option value="chalet">{t.search.chalet}</option>
                      <option value="townhouse">{t.search.townhouse}</option>
                      <option value="estate">{t.search.estate}</option>
                    </select>
                    <input
                      required
                      type="number"
                      placeholder={t.dashboard.phSqft}
                      value={sqft}
                      onChange={(e) => setSqft(e.target.value)}
                      className="px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] font-mono tabular-nums"
                    />
                    <input
                      required
                      type="number"
                      placeholder={t.dashboard.phBedrooms}
                      value={bedrooms}
                      onChange={(e) => setBedrooms(e.target.value)}
                      className="px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] font-mono tabular-nums"
                    />
                    <input
                      required
                      type="number"
                      placeholder={t.dashboard.phBathrooms}
                      value={bathrooms}
                      onChange={(e) => setBathrooms(e.target.value)}
                      className="px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] font-mono tabular-nums"
                    />
                    <select
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D]"
                    >
                      <option value={ASSET_IMAGES.limestoneEstate}>{t.dashboard.photoLimestone}</option>
                      <option value={ASSET_IMAGES.cliffsideVilla}>{t.dashboard.photoCliffside}</option>
                      <option value={ASSET_IMAGES.penthouseLiving}>{t.dashboard.photoPenthouse}</option>
                      <option value={ASSET_IMAGES.alpineResidence}>{t.dashboard.photoAlpine}</option>
                      <option value={ASSET_IMAGES.coastalVilla}>{t.dashboard.photoCoastal}</option>
                      <option value={ASSET_IMAGES.courtyardTownhouse}>{t.dashboard.photoCourtyard}</option>
                    </select>
                    <input
                      required
                      type="number"
                      step="0.0001"
                      placeholder={t.dashboard.phLat}
                      value={lat}
                      onChange={(e) => setLat(e.target.value)}
                      className="px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] font-mono tabular-nums"
                    />
                    <input
                      required
                      type="number"
                      step="0.0001"
                      placeholder={t.dashboard.phLng}
                      value={lng}
                      onChange={(e) => setLng(e.target.value)}
                      className="px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] font-mono tabular-nums"
                    />
                  </div>
                  <textarea
                    rows={3}
                    maxLength={1500}
                    placeholder={t.dashboard.phDescription}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D]"
                  />
                  <div className="space-y-2 pt-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <label className="text-xs font-semibold text-[#141413] dark:text-[#F4F2ED]">
                        {t.dashboard.amenitiesLabel}
                      </label>
                      <span className="text-[11px] text-[#141413]/60 dark:text-[#F4F2ED]/60">
                        {t.dashboard.amenitiesHint}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {t.dashboard.amenityPresets.map((preset, idx) => {
                        const checked = selectedAmenityIndices.includes(idx);
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => toggleAmenityPreset(idx)}
                            aria-pressed={checked}
                            className={`text-left px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                              checked
                                ? 'bg-[#141413] text-white border-[#141413] dark:bg-[#F4F2ED] dark:text-[#141413] dark:border-[#F4F2ED]'
                                : 'bg-[#FAF9F6] dark:bg-[#0E0E0D] border-[#141413]/15 dark:border-[#F4F2ED]/15 hover:border-[#9A7243] dark:hover:border-[#C9A46C]'
                            }`}
                          >
                            {preset}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      disabled={submittingListing}
                      className="px-5 py-2.5 text-xs font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg cursor-pointer"
                    >
                      {submittingListing ? t.dashboard.publishing : t.dashboard.publishButton}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCreateForm(false)}
                      className="px-4 py-2.5 text-xs font-medium border border-[#141413]/15 dark:border-[#F4F2ED]/15 rounded-lg cursor-pointer"
                    >
                      {t.common.cancel}
                    </button>
                  </div>
                </form>
              )}

              {/* Lead Pipeline Table */}
              <div className="border border-[#141413]/12 dark:border-[#F4F2ED]/12 rounded-xl overflow-hidden bg-white dark:bg-[#171715]">
                {inquiries.length === 0 ? (
                  <div className="p-8 text-center text-sm text-[#141413]/65 dark:text-[#F4F2ED]/65">
                    {t.dashboard.noLeadsText}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-[#141413]/10 dark:border-[#F4F2ED]/10 text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60">
                        <tr>
                          <th className="py-3 px-4 font-medium">{t.dashboard.colClient}</th>
                          <th className="py-3 px-4 font-medium">{t.dashboard.colResidence}</th>
                          <th className="py-3 px-4 font-medium">{t.dashboard.colDate}</th>
                          <th className="py-3 px-4 font-medium">{t.dashboard.colStage}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#141413]/8 dark:divide-[#F4F2ED]/8">
                        {inquiries.map((lead) => (
                          <tr key={lead.id}>
                            <td className="py-3 px-4">
                              <p className="font-medium">{lead.clientName}</p>
                              <p className="text-xs text-[#141413]/55 dark:text-[#F4F2ED]/55">
                                {lead.clientEmail}
                              </p>
                            </td>
                            <td className="py-3 px-4">{lead.propertyTitle}</td>
                            <td className="py-3 px-4 font-mono text-xs tabular-nums">
                              {lead.preferredDate}
                            </td>
                            <td className="py-3 px-4">
                              <select
                                aria-label={t.dashboard.colStage}
                                value={lead.status}
                                disabled={lead.status === 'closed' && !isAdmin}
                                onChange={(e) =>
                                  void updateInquiryStatus(lead, e.target.value as InquiryStatus)
                                }
                                className="px-2.5 py-1.5 text-xs rounded-md border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] cursor-pointer"
                              >
                                <option value="new">{t.analytics.stageNew}</option>
                                <option value="contacted">{t.analytics.stageContacted}</option>
                                <option value="scheduled">{t.analytics.stageScheduled}</option>
                                <option value="closed">{t.analytics.stageClosed}</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Agent Listings Table */}
              <div>
                <h3 className="font-display text-2xl font-medium mb-3">
                  {t.dashboard.agentListings}
                </h3>
                <div className="border border-[#141413]/12 dark:border-[#F4F2ED]/12 rounded-xl overflow-hidden bg-white dark:bg-[#171715]">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-[#141413]/10 dark:border-[#F4F2ED]/10 text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60">
                        <tr>
                          <th className="py-3 px-4 font-medium">{t.dashboard.colResidence}</th>
                          <th className="py-3 px-4 font-medium">{t.dashboard.colLocation}</th>
                          <th className="py-3 px-4 font-medium text-right">{t.dashboard.colPrice}</th>
                          <th className="py-3 px-4 font-medium">{t.dashboard.colStatus}</th>
                          <th className="py-3 px-4 font-medium text-right">{t.dashboard.colActions}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#141413]/8 dark:divide-[#F4F2ED]/8">
                        {agentManagedListings.map((prop) => (
                          <tr key={prop.id}>
                            <td className="py-3 px-4 font-medium">{prop.title}</td>
                            <td className="py-3 px-4 text-xs text-[#141413]/65 dark:text-[#F4F2ED]/65">
                              {prop.city}, {prop.country}
                            </td>
                            <td className="py-3 px-4 text-right font-mono text-xs tabular-nums">
                              {formatCurrency(prop.price, locale)}
                            </td>
                            <td className="py-3 px-4">
                              {prop.isCuratedShowcase ? (
                                <span className="text-xs text-[#141413]/65 dark:text-[#F4F2ED]/65">
                                  {prop.status === 'active'
                                    ? t.cards.statusActive
                                    : prop.status === 'pending'
                                      ? t.cards.statusPending
                                      : t.cards.statusSold}
                                </span>
                              ) : (
                                <select
                                  aria-label={t.dashboard.colStatus}
                                  value={prop.status}
                                  onChange={(e) =>
                                    void updateListing(prop.id, prop, {
                                      status: e.target.value as ListingStatus,
                                    })
                                  }
                                  className="px-2 py-1 text-xs rounded border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D]"
                                >
                                  <option value="active">{t.cards.statusActive}</option>
                                  <option value="pending">{t.cards.statusPending}</option>
                                  <option value="sold">{t.cards.statusSold}</option>
                                </select>
                              )}
                            </td>
                            <td className="py-3 px-4 text-right">
                              {!prop.isCuratedShowcase && (
                                <button
                                  type="button"
                                  onClick={() => void deleteListing(prop.id)}
                                  aria-label={`Delete ${prop.title}`}
                                  className="p-1.5 text-red-600 hover:bg-red-500/10 rounded cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'admin' && isAdmin && (
            <div className="space-y-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl font-medium">
                    {t.dashboard.analyticsTitle}
                  </h2>
                  <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60">
                    {t.dashboard.adminSubtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void seedCuratedPortfolio()}
                  className="px-4 py-2.5 text-xs font-semibold bg-[#9A7243] text-white dark:bg-[#C9A46C] dark:text-[#141413] rounded-lg hover:opacity-90 cursor-pointer"
                >
                  {t.dashboard.syncPortfolio}
                </button>
              </div>

              <AnalyticsView />

              {/* User & Role Management */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-[#9A7243] dark:text-[#C9A46C]" />
                  <h3 className="font-display text-2xl font-medium">
                    {t.dashboard.userRolesTitle}
                  </h3>
                </div>
                <div className="border border-[#141413]/12 dark:border-[#F4F2ED]/12 rounded-xl overflow-hidden bg-white dark:bg-[#171715]">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-[#141413]/10 dark:border-[#F4F2ED]/10 text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60">
                        <tr>
                          <th className="py-3 px-4 font-medium">{t.dashboard.colMember}</th>
                          <th className="py-3 px-4 font-medium">{t.dashboard.colEmail}</th>
                          <th className="py-3 px-4 font-medium">{t.dashboard.colLocale}</th>
                          <th className="py-3 px-4 font-medium">{t.dashboard.colRole}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#141413]/8 dark:divide-[#F4F2ED]/8">
                        {allUsers.map((u) => (
                          <tr key={u.uid}>
                            <td className="py-3 px-4 font-medium">{u.displayName}</td>
                            <td className="py-3 px-4 text-xs text-[#141413]/70 dark:text-[#F4F2ED]/70">
                              {u.email}
                            </td>
                            <td className="py-3 px-4 uppercase text-xs font-mono">
                              {u.preferredLang}
                            </td>
                            <td className="py-3 px-4">
                              <select
                                aria-label={`Role for ${u.displayName}`}
                                value={u.role}
                                onChange={(e) =>
                                  void updateUserRole(u, e.target.value as UserRole)
                                }
                                className="px-2.5 py-1.5 text-xs rounded-md border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] cursor-pointer"
                              >
                                <option value="client">{t.dashboard.roleClient}</option>
                                <option value="agent">{t.dashboard.roleAgent}</option>
                                <option value="admin">{t.dashboard.roleAdmin}</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
