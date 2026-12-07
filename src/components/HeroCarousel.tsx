import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe,
  MessageSquare,
  Moon,
  Sun,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatCurrency } from '../data/curatedPortfolio';
import { LOCALE_LABELS } from '../i18n/translations';
import { useThemeLanguage } from '../context/ThemeLanguageContext';
import type { Locale, PropertyListing } from '../types/realestate';

interface HeroCarouselProps {
  featuredEstates: PropertyListing[];
  onOpenDetails: (property: PropertyListing) => void;
  onLaunchTour: (property: PropertyListing) => void;
  onMessageAgent: (property: PropertyListing) => void;
  onScheduleViewing: (property: PropertyListing) => void;
}

export function HeroCarousel({
  featuredEstates,
  onOpenDetails,
  onLaunchTour,
  onMessageAgent,
  onScheduleViewing,
}: HeroCarouselProps) {
  const { darkMode, toggleDarkMode, locale, setLocale, t } = useThemeLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const slides = featuredEstates.length > 0 ? featuredEstates : [];
  const safeIndex = activeIndex % Math.max(1, slides.length);
  const current = slides[safeIndex];

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (!current) return null;

  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <section className="relative w-full overflow-hidden border-b border-[#141413]/10 dark:border-[#F4F2ED]/10 bg-[#141413]">
      {/* Architectural Showcase Carousel Backdrop */}
      <div className="relative h-[560px] sm:h-[640px] lg:h-[700px] w-full">
        {slides.map((slide, idx) => {
          const isCurrent = idx === safeIndex;
          const failed = imgFailed[slide.id];
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {!failed ? (
                <img
                  src={slide.imageUrl}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed((prev) => ({ ...prev, [slide.id]: true }))}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#1E1D1A] via-[#2A2620] to-[#121210] flex items-center justify-center">
                  <span className="font-display text-3xl text-white/50">{slide.title}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25" />
            </div>
          );
        })}

        {/* Top Utility Strip inside Hero (Theme & Multi-Language Switcher) */}
        <div className="relative z-20 max-w-[1440px] mx-auto px-4 sm:px-8 pt-5 flex items-center justify-between gap-4">
          <p className="text-xs tracking-widest uppercase text-white/80 font-medium">
            {t.hero.eyebrow}
          </p>
          <div className="flex items-center gap-2 bg-black/45 backdrop-blur-md border border-white/15 rounded-lg p-1">
            <div className="flex items-center gap-1.5 px-2 text-white/90">
              <Globe className="w-3.5 h-3.5 text-[#C9A46C]" />
              <select
                aria-label="Select Language"
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="bg-transparent text-xs font-medium text-white focus:outline-none cursor-pointer"
              >
                {(Object.keys(LOCALE_LABELS) as Locale[]).map((code) => (
                  <option key={code} value={code} className="bg-[#171715] text-white">
                    {LOCALE_LABELS[code]}
                  </option>
                ))}
              </select>
            </div>
            <span className="h-4 w-px bg-white/20" aria-hidden="true" />
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/10 rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-[#C9A46C]" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{darkMode ? t.common.light : t.common.dark}</span>
            </button>
          </div>
        </div>

        {/* Bottom Focal Editorial Overlay + Property Highlights + Quick Icons */}
        <div className="absolute inset-x-0 bottom-0 z-20 max-w-[1440px] mx-auto px-4 sm:px-8 pb-8 sm:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 text-white">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/80 mb-3">
                <span>{current.locationLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {current.bedrooms} {t.cards.beds}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {current.sqft.toLocaleString()} {t.cards.sqft}
                </span>
              </div>

              <h1
                onClick={() => onOpenDetails(current)}
                className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-medium leading-[1.05] tracking-tight text-white [text-wrap:balance] max-w-2xl mb-3 cursor-pointer hover:text-[#E4C99B] transition-colors"
              >
                {current.title}
              </h1>

              <p className="text-sm sm:text-base text-white/80 max-w-xl leading-relaxed mb-5">
                {current.description}
              </p>

              {/* Property Highlights (Unboxed editorial separators) */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#E4C99B] mb-6">
                {current.highlights.slice(0, 3).map((hl, i) => (
                  <span key={hl} className="flex items-center gap-3">
                    {i > 0 && <span aria-hidden="true">/</span>}
                    <span>{hl}</span>
                  </span>
                ))}
              </div>

              {/* Primary CTA + Quick Agent Messaging & Scheduling Icons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenDetails(current)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-white text-[#141413] rounded-lg hover:bg-[#FAF9F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.cards.viewDetails}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onLaunchTour(current)}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium bg-black/55 backdrop-blur-md text-white border border-white/25 rounded-lg hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-[#C9A46C]" />
                  <span>{t.hero.launchTour}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onMessageAgent(current)}
                  title={t.hero.messageAgent}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium bg-black/55 backdrop-blur-md text-white border border-white/25 rounded-lg hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#C9A46C]" />
                  <span>{t.hero.messageAgent}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onScheduleViewing(current)}
                  title={t.hero.scheduleViewing}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium bg-black/55 backdrop-blur-md text-white border border-white/25 rounded-lg hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#C9A46C]" />
                  <span>{t.hero.scheduleViewing}</span>
                </button>
              </div>
            </div>

            {/* Right: Asking Valuation & Carousel Controls */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start sm:items-end lg:items-end justify-between gap-4">
              <div className="bg-black/55 backdrop-blur-md border border-white/15 rounded-xl px-5 py-4 text-white">
                <p className="text-xs text-white/70 mb-1">{t.hero.offeringValuation}</p>
                <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums">
                  {formatCurrency(current.price, locale)}
                </p>
                <p className="text-xs text-white/70 mt-1">
                  {t.common.advisor}: {current.agentName}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 mr-2">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`View slide ${idx + 1}: ${s.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === safeIndex
                          ? 'w-8 bg-[#C9A46C]'
                          : 'w-2.5 bg-white/35 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label={t.hero.previous}
                  className="p-2.5 rounded-lg bg-black/55 backdrop-blur-md border border-white/20 text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label={t.hero.next}
                  className="p-2.5 rounded-lg bg-black/55 backdrop-blur-md border border-white/20 text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
