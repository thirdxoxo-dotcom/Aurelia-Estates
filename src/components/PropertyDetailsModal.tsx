import {
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Trees,
  Waves,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ASSET_IMAGES, formatCurrency } from '../data/curatedPortfolio';
import { useAuthData } from '../context/AuthDataContext';
import { useThemeLanguage } from '../context/ThemeLanguageContext';
import type { AmenityCategory, PropertyListing, TourHotspot, TourRoom } from '../types/realestate';

interface PropertyDetailsModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  onLaunchTour: (property: PropertyListing) => void;
  onMessageAgent: (property: PropertyListing) => void;
  onScheduleViewing: (property: PropertyListing) => void;
  onSelectOnMap: (property: PropertyListing) => void;
  onRequireAuth: () => void;
}

export function PropertyDetailsModal({
  property,
  onClose,
  onLaunchTour,
  onMessageAgent,
  onScheduleViewing,
  onSelectOnMap,
  onRequireAuth,
}: PropertyDetailsModalProps) {
  const { locale, t } = useThemeLanguage();
  const { firebaseUser, isPropertySaved, toggleSaveProperty } = useAuthData();

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [selectedHotspot, setSelectedHotspot] = useState<TourHotspot | null>(null);

  useEffect(() => {
    setActivePhotoIdx(0);
    setSelectedHotspot(null);
  }, [property?.id]);

  if (!property) return null;

  const saved = isPropertySaved(property.id);

  const statusLabel =
    property.status === 'active'
      ? t.cards.statusActive
      : property.status === 'pending'
        ? t.cards.statusPending
        : t.cards.statusSold;

  const propertyTypeLabel =
    property.propertyType === 'villa'
      ? t.search.villa
      : property.propertyType === 'penthouse'
        ? t.search.penthouse
        : property.propertyType === 'chalet'
          ? t.search.chalet
          : property.propertyType === 'townhouse'
            ? t.search.townhouse
            : t.search.estate;

  const fallbackGallery: TourRoom[] = [
    {
      id: 'primary-elevation',
      name: property.title,
      dimensions: `${property.sqft.toLocaleString()} ${t.cards.sqft}`,
      materials: t.details.specsTitle,
      imageUrl: property.imageUrl,
      hotspots: [],
    },
    {
      id: 'interior-gallery',
      name: t.tour.roomsLabel,
      dimensions: '44 ft × 28 ft',
      materials: t.tour.materialsLabel,
      imageUrl: ASSET_IMAGES.penthouseLiving,
      hotspots: [],
    },
  ];

  const galleryRooms =
    property.tourRooms && property.tourRooms.length > 0 ? property.tourRooms : fallbackGallery;
  const safeIdx = activePhotoIdx % galleryRooms.length;
  const activeRoom = galleryRooms[safeIdx];

  const sqmApprox = Math.round(property.sqft * 0.092903);

  const handleSave = () => {
    if (!firebaseUser) {
      onClose();
      onRequireAuth();
      return;
    }
    void toggleSaveProperty(property);
  };

  const handlePrevPhoto = () => {
    setActivePhotoIdx((prev) => (prev - 1 + galleryRooms.length) % galleryRooms.length);
    setSelectedHotspot(null);
  };

  const handleNextPhoto = () => {
    setActivePhotoIdx((prev) => (prev + 1) % galleryRooms.length);
    setSelectedHotspot(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={property.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl bg-[#FAF9F6] dark:bg-[#171715] text-[#141413] dark:text-[#F4F2ED] border border-[#141413]/15 dark:border-[#F4F2ED]/15 rounded-2xl overflow-hidden flex flex-col max-h-[92vh] shadow-2xl"
      >
        {/* Top Modal Header */}
        <div className="px-5 sm:px-7 py-4 border-b border-[#141413]/10 dark:border-[#F4F2ED]/10 flex items-start sm:items-center justify-between gap-4 bg-white dark:bg-[#171715]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A7243] dark:text-[#C9A46C] font-medium mb-0.5">
              <span>{property.locationLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{propertyTypeLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{statusLabel}</span>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="font-display text-2xl sm:text-3xl font-medium truncate">
                {property.title}
              </h2>
              <span className="font-mono text-lg sm:text-xl font-semibold text-[#9A7243] dark:text-[#C9A46C] tabular-nums">
                {formatCurrency(property.price, locale)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSave}
              aria-label={saved ? t.cards.saved : t.cards.saveEstate}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                saved
                  ? 'bg-[#9A7243] text-white border-[#9A7243] dark:bg-[#C9A46C] dark:text-[#141413] dark:border-[#C9A46C]'
                  : 'border-[#141413]/15 dark:border-[#F4F2ED]/15 hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">{saved ? t.cards.saved : t.cards.saveEstate}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.close}
              className="p-2 rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Detail Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-8">
          {/* Picture Gallery & Interactive Picture Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-3">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-black border border-[#141413]/12 dark:border-[#F4F2ED]/12 select-none">
                <img
                  src={activeRoom.imageUrl}
                  alt={activeRoom.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

                {/* Interactive Photo Hotspots */}
                {activeRoom.hotspots.map((hs) => {
                  const active = selectedHotspot?.id === hs.id;
                  return (
                    <button
                      key={hs.id}
                      type="button"
                      onClick={() => setSelectedHotspot(active ? null : hs)}
                      style={{ left: `${hs.xPercent}%`, top: `${hs.yPercent}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg text-[11px] font-medium backdrop-blur-md border transition-transform cursor-pointer ${
                        active
                          ? 'bg-[#C9A46C] text-[#141413] border-white scale-105'
                          : 'bg-black/65 text-white border-white/30 hover:scale-105'
                      }`}
                    >
                      {hs.label}
                    </button>
                  );
                })}

                {/* Top Left Photo Counter + Top Right 360° Launch */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md text-[11px] font-mono text-white border border-white/15 tabular-nums">
                    {t.details.photoLabel} {safeIdx + 1} {t.details.of} {galleryRooms.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onLaunchTour(property);
                    }}
                    className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-[#141413] text-xs font-semibold hover:bg-[#FAF9F6] transition-colors cursor-pointer shadow"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#9A7243]" />
                    <span>{t.details.openTour}</span>
                  </button>
                </div>

                {/* Bottom Picture Caption + Prev/Next Gallery Controls */}
                <div className="absolute bottom-3 inset-x-3 flex items-end justify-between gap-3">
                  <div className="bg-black/65 backdrop-blur-md border border-white/15 rounded-lg px-3.5 py-2 text-white max-w-lg">
                    <p className="text-xs font-semibold">{activeRoom.name}</p>
                    <p className="text-[11px] text-white/80">
                      {activeRoom.dimensions} · {activeRoom.materials}
                    </p>
                  </div>

                  {galleryRooms.length > 1 && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={handlePrevPhoto}
                        aria-label={t.hero.previous}
                        className="p-2 rounded-lg bg-black/65 text-white border border-white/20 hover:bg-black/85 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextPhoto}
                        aria-label={t.hero.next}
                        className="p-2 rounded-lg bg-black/65 text-white border border-white/20 hover:bg-black/85 cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {galleryRooms.map((room, idx) => {
                  const isCurrent = idx === safeIdx;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => {
                        setActivePhotoIdx(idx);
                        setSelectedHotspot(null);
                      }}
                      className={`group text-left rounded-lg overflow-hidden border transition-all cursor-pointer bg-white dark:bg-[#1D1C19] ${
                        isCurrent
                          ? 'border-[#9A7243] dark:border-[#C9A46C] ring-2 ring-[#9A7243]/25'
                          : 'border-[#141413]/12 dark:border-[#F4F2ED]/12 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F3F1EC] dark:bg-[#22211E]">
                        <img
                          src={room.imageUrl}
                          alt={room.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <p className="px-2.5 py-1.5 text-[11px] font-medium truncate">
                        {room.name}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Active Picture Details + Key Specifications */}
            <div className="lg:col-span-4 space-y-5">
              {/* Active Picture & Hotspot Details Card */}
              <div className="p-5 rounded-xl bg-white dark:bg-[#1D1C19] border border-[#141413]/12 dark:border-[#F4F2ED]/12 space-y-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#9A7243] dark:text-[#C9A46C] font-semibold mb-1">
                    {t.details.galleryTitle}
                  </p>
                  <h3 className="font-display text-2xl font-medium">{activeRoom.name}</h3>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#141413]/10 dark:border-[#F4F2ED]/10 text-xs">
                  <div>
                    <span className="text-[#141413]/55 dark:text-[#F4F2ED]/55 block mb-0.5">
                      {t.tour.dimensionsLabel}
                    </span>
                    <span className="font-mono font-medium tabular-nums">{activeRoom.dimensions}</span>
                  </div>
                  <div>
                    <span className="text-[#141413]/55 dark:text-[#F4F2ED]/55 block mb-0.5">
                      {t.tour.materialsLabel}
                    </span>
                    <span className="font-medium leading-snug block">{activeRoom.materials}</span>
                  </div>
                </div>

                {/* Hotspot Details List or Active Selection */}
                {activeRoom.hotspots.length > 0 && (
                  <div className="pt-3 border-t border-[#141413]/10 dark:border-[#F4F2ED]/10 space-y-2.5">
                    <p className="text-xs font-semibold text-[#141413]/80 dark:text-[#F4F2ED]/80">
                      {t.details.hotspotDetails}
                    </p>
                    <p className="text-[11px] text-[#141413]/55 dark:text-[#F4F2ED]/55">
                      {t.details.tapHotspotHint}
                    </p>
                    <div className="space-y-2">
                      {activeRoom.hotspots.map((hs) => {
                        const isSelected = selectedHotspot?.id === hs.id;
                        return (
                          <button
                            key={hs.id}
                            type="button"
                            onClick={() => setSelectedHotspot(isSelected ? null : hs)}
                            className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#F3F1EC] dark:bg-[#2A2824] border-[#9A7243] dark:border-[#C9A46C]'
                                : 'border-[#141413]/10 dark:border-[#F4F2ED]/10 hover:bg-[#FAF9F6] dark:hover:bg-[#22211E]'
                            }`}
                          >
                            <p className="text-xs font-semibold text-[#9A7243] dark:text-[#C9A46C]">
                              {hs.label}
                            </p>
                            <p className="text-xs text-[#141413]/75 dark:text-[#F4F2ED]/75 mt-1 leading-relaxed">
                              {hs.detail}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Residence Quick Specs */}
              <div className="p-5 rounded-xl bg-white dark:bg-[#1D1C19] border border-[#141413]/12 dark:border-[#F4F2ED]/12 space-y-3">
                <p className="text-xs font-semibold text-[#141413]/80 dark:text-[#F4F2ED]/80">
                  {t.details.specsTitle}
                </p>
                <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
                  <div>
                    <span className="text-[#141413]/55 dark:text-[#F4F2ED]/55 block">
                      {t.cards.beds}
                    </span>
                    <span className="font-mono text-sm font-semibold tabular-nums">
                      {property.bedrooms}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#141413]/55 dark:text-[#F4F2ED]/55 block">
                      {t.cards.baths}
                    </span>
                    <span className="font-mono text-sm font-semibold tabular-nums">
                      {property.bathrooms}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#141413]/55 dark:text-[#F4F2ED]/55 block">
                      {t.details.floorArea}
                    </span>
                    <span className="font-mono text-sm font-semibold tabular-nums">
                      {property.sqft.toLocaleString()} {t.cards.sqft} ({sqmApprox.toLocaleString()} {t.details.sqmLabel})
                    </span>
                  </div>
                  <div>
                    <span className="text-[#141413]/55 dark:text-[#F4F2ED]/55 block">
                      {t.details.propertyType}
                    </span>
                    <span className="text-sm font-medium">{propertyTypeLabel}</span>
                  </div>
                  <div className="col-span-2 pt-2 border-t border-[#141413]/8 dark:border-[#F4F2ED]/8 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[#141413]/55 dark:text-[#F4F2ED]/55 block">
                        {t.details.coordinates}
                      </span>
                      <span className="font-mono text-xs tabular-nums">
                        {property.lat.toFixed(4)}° N, {property.lng.toFixed(4)}° E
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectOnMap(property);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 text-xs font-medium hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#9A7243] dark:text-[#C9A46C]" />
                      <span>{t.details.viewOnMap}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lower Section: Architectural Overview + Highlights + Advisory & Direct Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-[#141413]/10 dark:border-[#F4F2ED]/10">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="font-display text-2xl font-medium mb-2">
                  {t.details.overview}
                </h3>
                <p className="text-sm sm:text-base text-[#141413]/80 dark:text-[#F4F2ED]/80 leading-relaxed">
                  {property.description}
                </p>
              </div>

              {property.highlights.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9A7243] dark:text-[#C9A46C] mb-3">
                    {t.details.highlightsTitle}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {property.highlights.map((hl) => (
                      <div
                        key={hl}
                        className="flex items-start gap-2.5 p-3 rounded-lg bg-white dark:bg-[#1D1C19] border border-[#141413]/10 dark:border-[#F4F2ED]/10 text-xs sm:text-sm"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#9A7243] dark:text-[#C9A46C] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {property.amenities && property.amenities.length > 0 && (
                <div className="pt-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9A7243] dark:text-[#C9A46C] mb-3">
                    {t.details.amenitiesTitle}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {property.amenities.map((group) => {
                      const renderCategoryIcon = (category: AmenityCategory) => {
                        switch (category) {
                          case 'wellness':
                            return <Waves className="w-4 h-4 text-[#9A7243] dark:text-[#C9A46C] shrink-0" />;
                          case 'interior':
                            return <Sparkles className="w-4 h-4 text-[#9A7243] dark:text-[#C9A46C] shrink-0" />;
                          case 'security':
                            return <ShieldCheck className="w-4 h-4 text-[#9A7243] dark:text-[#C9A46C] shrink-0" />;
                          case 'grounds':
                            return <Trees className="w-4 h-4 text-[#9A7243] dark:text-[#C9A46C] shrink-0" />;
                        }
                      };
                      return (
                        <div
                          key={group.category}
                          className="p-4 rounded-xl bg-white dark:bg-[#1D1C19] border border-[#141413]/10 dark:border-[#F4F2ED]/10 space-y-2.5"
                        >
                          <div className="flex items-center gap-2 pb-2 border-b border-[#141413]/8 dark:border-[#F4F2ED]/8">
                            {renderCategoryIcon(group.category)}
                            <span className="text-xs font-semibold text-[#141413] dark:text-[#F4F2ED]">
                              {t.details.amenityCategories[group.category]}
                            </span>
                          </div>
                          <ul className="space-y-1.5">
                            {group.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs text-[#141413]/80 dark:text-[#F4F2ED]/80 leading-snug"
                              >
                                <span
                                  aria-hidden="true"
                                  className="w-1 h-1 rounded-full bg-[#9A7243] dark:bg-[#C9A46C] mt-1.5 shrink-0"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 rounded-xl bg-white dark:bg-[#1D1C19] border border-[#141413]/12 dark:border-[#F4F2ED]/12 space-y-4">
                <div>
                  <p className="text-xs text-[#9A7243] dark:text-[#C9A46C] font-medium">
                    {t.details.advisoryTitle}
                  </p>
                  <h3 className="font-display text-2xl font-medium mt-0.5">
                    {property.agentName}
                  </h3>
                  <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60">
                    {t.details.privateConcierge}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onMessageAgent(property);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{t.hero.messageAgent}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onScheduleViewing(property);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium border border-[#141413]/20 dark:border-[#F4F2ED]/20 rounded-lg hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 transition-colors cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{t.hero.scheduleViewing}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onLaunchTour(property);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#9A7243] dark:text-[#C9A46C] hover:underline cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>{t.details.openTour}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
