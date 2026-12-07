import { Bookmark, Calendar, Compass, MapPin, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency } from '../data/curatedPortfolio';
import { useAuthData } from '../context/AuthDataContext';
import { useThemeLanguage } from '../context/ThemeLanguageContext';
import type { PropertyListing } from '../types/realestate';

interface PropertyCardProps {
  property: PropertyListing;
  isSelected?: boolean;
  onOpenDetails: (property: PropertyListing) => void;
  onSelectOnMap: (property: PropertyListing) => void;
  onLaunchTour: (property: PropertyListing) => void;
  onMessageAgent: (property: PropertyListing) => void;
  onScheduleTour: (property: PropertyListing) => void;
  onRequireAuth: () => void;
}

export function PropertyCard({
  property,
  isSelected,
  onOpenDetails,
  onSelectOnMap,
  onLaunchTour,
  onMessageAgent,
  onScheduleTour,
  onRequireAuth,
}: PropertyCardProps) {
  const { locale, t } = useThemeLanguage();
  const { firebaseUser, isPropertySaved, toggleSaveProperty } = useAuthData();
  const [imgError, setImgError] = useState(false);

  const saved = isPropertySaved(property.id);

  const statusLabel =
    property.status === 'active'
      ? t.cards.statusActive
      : property.status === 'pending'
        ? t.cards.statusPending
        : t.cards.statusSold;

  const handleSave = () => {
    if (!firebaseUser) {
      onRequireAuth();
      return;
    }
    void toggleSaveProperty(property);
  };

  return (
    <article
      className={`group flex flex-col bg-white dark:bg-[#171715] border rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 ${
        isSelected
          ? 'border-[#9A7243] dark:border-[#C9A46C]'
          : 'border-[#141413]/12 dark:border-[#F4F2ED]/12'
      }`}
    >
      {/* 4:3 Imagery Container with Click-for-Details & Zero-Broken-Image fallback */}
      <div
        onClick={() => onOpenDetails(property)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetails(property);
          }
        }}
        aria-label={`${property.title} — ${t.cards.inspectPhotos}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F1EC] dark:bg-[#22211E] cursor-pointer"
      >
        {!imgError ? (
          <img
            src={property.imageUrl}
            alt={property.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EFECE5] to-[#DFD9CC] dark:from-[#22211E] dark:to-[#171715]">
            <Compass className="w-8 h-8 text-[#9A7243] dark:text-[#C9A46C] mb-2" />
            <span className="font-display text-xl text-[#141413] dark:text-[#F4F2ED]">
              {property.title}
            </span>
          </div>
        )}

        {/* Hover View Details Caption */}
        <span className="pointer-events-none absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md text-[11px] font-medium text-white border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity">
          {t.cards.inspectPhotos}
        </span>

        {/* Single Save Bookmark Action Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSave();
          }}
          aria-label={saved ? t.cards.saved : t.cards.saveEstate}
          title={saved ? t.cards.saved : t.cards.saveEstate}
          className={`absolute top-3 right-3 p-2.5 rounded-lg backdrop-blur-md border transition-colors cursor-pointer ${
            saved
              ? 'bg-[#9A7243] text-white border-[#9A7243] dark:bg-[#C9A46C] dark:text-[#141413] dark:border-[#C9A46C]'
              : 'bg-black/45 text-white border-white/20 hover:bg-black/65'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div
          onClick={() => onOpenDetails(property)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenDetails(property);
            }
          }}
          className="cursor-pointer"
        >
          {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
          <div className="flex items-center gap-2 text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 mb-1.5">
            <span className="truncate">{property.city}, {property.country}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{statusLabel}</span>
          </div>

          <h3 className="font-display text-2xl font-medium leading-snug text-[#141413] dark:text-[#F4F2ED] mb-1 group-hover:text-[#9A7243] dark:group-hover:text-[#C9A46C] transition-colors">
            {property.title}
          </h3>

          <p className="font-mono text-base font-medium text-[#9A7243] dark:text-[#C9A46C] tabular-nums mb-3">
            {formatCurrency(property.price, locale)}
          </p>

          <p className="text-xs sm:text-sm text-[#141413]/70 dark:text-[#F4F2ED]/70 line-clamp-2 leading-relaxed">
            {property.description}
          </p>

          {(() => {
            const allAmenities = (property.amenities ?? []).flatMap((g) => g.items);
            const previewItems =
              property.highlights.length > 0 ? property.highlights.slice(0, 2) : allAmenities.slice(0, 2);
            const totalCount = allAmenities.length || property.highlights.length;
            if (previewItems.length === 0) return null;
            return (
              <div className="mt-3 pt-2.5 border-t border-[#141413]/8 dark:border-[#F4F2ED]/8 flex items-center justify-between gap-2 text-[11px]">
                <span className="text-[#141413]/75 dark:text-[#F4F2ED]/75 truncate">
                  {previewItems.join(' · ')}
                </span>
                <span className="font-mono font-medium text-[#9A7243] dark:text-[#C9A46C] whitespace-nowrap shrink-0 tabular-nums">
                  {totalCount} {t.cards.amenitiesCount}
                </span>
              </div>
            );
          })()}
        </div>

        {/* Specs + Quick Action Controls */}
        <div className="pt-3 border-t border-[#141413]/10 dark:border-[#F4F2ED]/10 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs text-[#141413]/70 dark:text-[#F4F2ED]/70 tabular-nums">
            <div className="flex items-center gap-2 min-w-0 truncate">
              <span>
                {property.bedrooms} {t.cards.beds}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {property.bathrooms} {t.cards.baths}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {property.sqft.toLocaleString()} {t.cards.sqft}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onOpenDetails(property)}
              className="text-xs font-semibold text-[#9A7243] dark:text-[#C9A46C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.cards.viewDetails} →
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onLaunchTour(property)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{t.cards.virtualTour}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectOnMap(property)}
              title={t.cards.locateOnMap}
              aria-label={t.cards.locateOnMap}
              className="p-2 rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 transition-colors cursor-pointer"
            >
              <MapPin className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onMessageAgent(property)}
              title={t.cards.messageAgent}
              aria-label={t.cards.messageAgent}
              className="p-2 rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onScheduleTour(property)}
              title={t.cards.scheduleTour}
              aria-label={t.cards.scheduleTour}
              className="p-2 rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
