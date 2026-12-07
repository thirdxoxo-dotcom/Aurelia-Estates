import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Maximize2,
  MessageSquare,
  X,
} from 'lucide-react';
import { useState, type PointerEvent } from 'react';
import { ASSET_IMAGES, formatCurrency } from '../data/curatedPortfolio';
import { useThemeLanguage } from '../context/ThemeLanguageContext';
import type { PropertyListing, TourHotspot, TourRoom } from '../types/realestate';

interface VirtualTourModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  onMessageAgent: (property: PropertyListing) => void;
  onScheduleViewing: (property: PropertyListing) => void;
}

export function VirtualTourModal({
  property,
  onClose,
  onMessageAgent,
  onScheduleViewing,
}: VirtualTourModalProps) {
  const { locale, t } = useThemeLanguage();
  const [roomIndex, setRoomIndex] = useState(0);
  const [panX, setPanX] = useState(50);
  const [zoomScale, setZoomScale] = useState(1.15);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [selectedHotspot, setSelectedHotspot] = useState<TourHotspot | null>(null);

  if (!property) return null;

  const fallbackRooms: TourRoom[] = [
    {
      id: 'primary-view',
      name: 'Architectural Elevation',
      dimensions: `${property.sqft.toLocaleString()} sq ft Total`,
      materials: 'Natural Stone, Architectural Glass & Custom Millwork',
      imageUrl: property.imageUrl,
      hotspots: [
        {
          id: 'hs-main',
          xPercent: 52,
          yPercent: 48,
          label: 'Primary Living Pavilion',
          detail: property.description,
        },
      ],
    },
    {
      id: 'interior-salon',
      name: 'Double-Height Living Gallery',
      dimensions: '44 ft × 28 ft',
      materials: 'Honed Travertine & Brushed Bronze',
      imageUrl: ASSET_IMAGES.penthouseLiving,
      hotspots: [
        {
          id: 'hs-salon',
          xPercent: 42,
          yPercent: 55,
          label: 'Panoramic Living Core',
          detail: 'Floor-to-ceiling low-iron glazing engineered for natural daylight.',
        },
      ],
    },
  ];

  const rooms = property.tourRooms && property.tourRooms.length > 0 ? property.tourRooms : fallbackRooms;
  const activeRoom = rooms[roomIndex % rooms.length];

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setDragStartX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const delta = e.clientX - dragStartX;
    setDragStartX(e.clientX);
    setPanX((prev) => Math.max(0, Math.min(100, prev - delta * 0.14)));
  };

  const handlePointerUp = () => setIsDragging(false);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.tour.modalTitle}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      <div className="w-full max-w-6xl bg-[#FAF9F6] dark:bg-[#171715] text-[#141413] dark:text-[#F4F2ED] border border-[#141413]/15 dark:border-[#F4F2ED]/15 rounded-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-[#141413]/10 dark:border-[#F4F2ED]/10 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#9A7243] dark:text-[#C9A46C] font-medium">
              {t.tour.modalTitle}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-medium truncate">
              {property.title} — {formatCurrency(property.price, locale)}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setZoomScale((z) => (z > 1.2 ? 1.1 : 1.38))}
              aria-label={t.tour.magnify}
              className="p-2 rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.tour.closeTour}
              className="p-2 rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Panoramic Interactive Viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
          <div className="lg:col-span-8 relative min-h-[340px] sm:min-h-[460px] bg-black overflow-hidden select-none">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className={`relative w-full h-full min-h-[340px] sm:min-h-[460px] ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              <img
                src={activeRoom.imageUrl}
                alt={activeRoom.name}
                referrerPolicy="no-referrer"
                draggable={false}
                style={{
                  objectPosition: `${panX}% 50%`,
                  transform: `scale(${zoomScale})`,
                }}
                className="w-full h-full object-cover transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 pointer-events-none" />

              {/* Spatial Hotspots */}
              {activeRoom.hotspots.map((hs) => {
                const active = selectedHotspot?.id === hs.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedHotspot(active ? null : hs);
                    }}
                    style={{ left: `${hs.xPercent}%`, top: `${hs.yPercent}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg text-xs font-medium backdrop-blur-md border transition-transform cursor-pointer ${
                      active
                        ? 'bg-[#C9A46C] text-[#141413] border-white scale-105'
                        : 'bg-black/65 text-white border-white/30 hover:scale-105'
                    }`}
                  >
                    {hs.label}
                  </button>
                );
              })}
            </div>

            {/* Panoramic Navigation Controls */}
            <div className="absolute bottom-4 inset-x-4 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
              <div className="bg-black/65 backdrop-blur-md border border-white/15 rounded-lg px-3.5 py-2 text-xs text-white/90 pointer-events-auto flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-[#C9A46C]" />
                <span>{t.tour.panHint}</span>
              </div>
              <div className="flex items-center gap-2 pointer-events-auto">
                <button
                  type="button"
                  aria-label={t.tour.panLeft}
                  onClick={() => setPanX((p) => Math.max(0, p - 18))}
                  className="p-2 rounded-lg bg-black/65 text-white border border-white/20 hover:bg-black/80 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label={t.tour.panRight}
                  onClick={() => setPanX((p) => Math.min(100, p + 18))}
                  className="p-2 rounded-lg bg-black/65 text-white border border-white/20 hover:bg-black/80 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Inspection Panel */}
          <div className="lg:col-span-4 p-5 sm:p-6 border-t lg:border-t-0 lg:border-l border-[#141413]/10 dark:border-[#F4F2ED]/10 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 mb-2">
                  {t.tour.roomsLabel}
                </p>
                <div className="space-y-2">
                  {rooms.map((r, idx) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => {
                        setRoomIndex(idx);
                        setSelectedHotspot(null);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                        idx === roomIndex % rooms.length
                          ? 'bg-[#141413] text-white border-[#141413] dark:bg-[#F4F2ED] dark:text-[#141413] dark:border-[#F4F2ED]'
                          : 'border-[#141413]/12 dark:border-[#F4F2ED]/12 hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5'
                      }`}
                    >
                      {r.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#141413]/10 dark:border-[#F4F2ED]/10 space-y-2 text-xs">
                <div>
                  <span className="text-[#141413]/55 dark:text-[#F4F2ED]/55 block">
                    {t.tour.dimensionsLabel}
                  </span>
                  <span className="font-mono text-sm tabular-nums">{activeRoom.dimensions}</span>
                </div>
                <div>
                  <span className="text-[#141413]/55 dark:text-[#F4F2ED]/55 block">
                    {t.tour.materialsLabel}
                  </span>
                  <span className="text-sm">{activeRoom.materials}</span>
                </div>
              </div>

              {selectedHotspot && (
                <div className="p-4 rounded-xl bg-[#F3F1EC] dark:bg-[#22211E] border border-[#9A7243]/30 dark:border-[#C9A46C]/30">
                  <p className="text-xs font-semibold text-[#9A7243] dark:text-[#C9A46C] mb-1">
                    {selectedHotspot.label}
                  </p>
                  <p className="text-xs leading-relaxed text-[#141413]/80 dark:text-[#F4F2ED]/80">
                    {selectedHotspot.detail}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[#141413]/10 dark:border-[#F4F2ED]/10">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onMessageAgent(property);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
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
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#141413]/20 dark:border-[#F4F2ED]/20 rounded-lg hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.hero.scheduleViewing}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
