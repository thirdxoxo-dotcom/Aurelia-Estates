import { Compass, RotateCcw, Search } from 'lucide-react';
import { useThemeLanguage } from '../context/ThemeLanguageContext';
import type { PropertyFilter, PropertyType } from '../types/realestate';

interface SearchFilterBarProps {
  filter: PropertyFilter;
  onChange: (next: PropertyFilter) => void;
  onReset: () => void;
  resultCount: number;
}

export function SearchFilterBar({
  filter,
  onChange,
  onReset,
  resultCount,
}: SearchFilterBarProps) {
  const { t } = useThemeLanguage();

  return (
    <div className="bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12 rounded-xl p-4 sm:p-5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        {/* Location / Residence Keyword Search */}
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-[#141413]/45 dark:text-[#F4F2ED]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filter.searchQuery}
            onChange={(e) => onChange({ ...filter, searchQuery: e.target.value })}
            placeholder={t.search.locationPlaceholder}
            aria-label={t.search.locationPlaceholder}
            className="w-full pl-10 pr-3 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] text-[#141413] dark:text-[#F4F2ED] placeholder:text-[#141413]/45 dark:placeholder:text-[#F4F2ED]/45 focus:outline-none focus:ring-2 focus:ring-[#9A7243]/40"
          />
        </div>

        {/* Property Type */}
        <div className="md:col-span-2">
          <select
            aria-label="Property Type"
            value={filter.propertyType}
            onChange={(e) =>
              onChange({ ...filter, propertyType: e.target.value as PropertyType | 'all' })
            }
            className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] text-[#141413] dark:text-[#F4F2ED] focus:outline-none focus:ring-2 focus:ring-[#9A7243]/40 cursor-pointer"
          >
            <option value="all">{t.search.allTypes}</option>
            <option value="villa">{t.search.villa}</option>
            <option value="penthouse">{t.search.penthouse}</option>
            <option value="chalet">{t.search.chalet}</option>
            <option value="townhouse">{t.search.townhouse}</option>
            <option value="estate">{t.search.estate}</option>
          </select>
        </div>

        {/* Price Ceiling (PHP) */}
        <div className="md:col-span-2">
          <select
            aria-label={t.search.maxPrice}
            value={filter.maxPrice}
            onChange={(e) => onChange({ ...filter, maxPrice: Number(e.target.value) })}
            className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] text-[#141413] dark:text-[#F4F2ED] focus:outline-none focus:ring-2 focus:ring-[#9A7243]/40 cursor-pointer"
          >
            <option value={0}>{t.search.anyPrice}</option>
            <option value={200000000}>{t.common.upTo} ₱200M</option>
            <option value={350000000}>{t.common.upTo} ₱350M</option>
            <option value={500000000}>{t.common.upTo} ₱500M</option>
            <option value={800000000}>{t.common.upTo} ₱800M</option>
          </select>
        </div>

        {/* Minimum Bedrooms */}
        <div className="md:col-span-2">
          <select
            aria-label={t.search.minBeds}
            value={filter.minBeds}
            onChange={(e) => onChange({ ...filter, minBeds: Number(e.target.value) })}
            className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] text-[#141413] dark:text-[#F4F2ED] focus:outline-none focus:ring-2 focus:ring-[#9A7243]/40 cursor-pointer"
          >
            <option value={0}>{t.search.anyBeds}</option>
            <option value={4}>4+ {t.cards.beds}</option>
            <option value={5}>5+ {t.cards.beds}</option>
            <option value={6}>6+ {t.cards.beds}</option>
          </select>
        </div>

        {/* Sort */}
        <div className="md:col-span-2">
          <select
            aria-label={t.search.sortBy}
            value={filter.sortBy}
            onChange={(e) =>
              onChange({
                ...filter,
                sortBy: e.target.value as PropertyFilter['sortBy'],
              })
            }
            className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] text-[#141413] dark:text-[#F4F2ED] focus:outline-none focus:ring-2 focus:ring-[#9A7243]/40 cursor-pointer"
          >
            <option value="featured">{t.search.sortFeatured}</option>
            <option value="price-desc">{t.search.sortPriceDesc}</option>
            <option value="price-asc">{t.search.sortPriceAsc}</option>
            <option value="sqft-desc">{t.search.sortSqftDesc}</option>
          </select>
        </div>
      </div>

      {/* Bottom Filter Strip */}
      <div className="mt-3 pt-3 border-t border-[#141413]/8 dark:border-[#F4F2ED]/8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() =>
              onChange({ ...filter, virtualTourOnly: !filter.virtualTourOnly })
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
              filter.virtualTourOnly
                ? 'bg-[#141413] text-white border-[#141413] dark:bg-[#F4F2ED] dark:text-[#141413] dark:border-[#F4F2ED]'
                : 'border-[#141413]/15 dark:border-[#F4F2ED]/15 text-[#141413]/80 dark:text-[#F4F2ED]/80 hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>{t.search.virtualTourOnly}</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#141413]/65 dark:text-[#F4F2ED]/65 hover:text-[#141413] dark:hover:text-[#F4F2ED] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.search.resetFilters}</span>
          </button>
        </div>

        <p className="text-xs font-medium text-[#141413]/65 dark:text-[#F4F2ED]/65 tabular-nums">
          {resultCount} {t.search.resultsCount}
        </p>
      </div>
    </div>
  );
}
