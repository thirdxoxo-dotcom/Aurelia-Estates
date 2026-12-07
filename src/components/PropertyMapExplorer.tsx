/// <reference types="google.maps" />
import {
  AdvancedMarker,
  type AdvancedMarkerProps,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import { Calendar, Compass, MapPin, Maximize, MessageSquare } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { formatCurrency } from '../data/curatedPortfolio';
import { useThemeLanguage } from '../context/ThemeLanguageContext';
import type { PropertyListing } from '../types/realestate';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
const Z_INDEX_SELECTED = 1000;
const Z_INDEX_HOVER = 999;

function useAdvancedMarkerRef() {
  const [marker, setMarker] = useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const refCallback = useCallback((m: google.maps.marker.AdvancedMarkerElement | null) => {
    setMarker(m);
  }, []);
  return [refCallback, marker] as const;
}

interface AdvancedMarkerWithRefProps extends AdvancedMarkerProps {
  onMarkerClick: (marker: google.maps.marker.AdvancedMarkerElement) => void;
}

function AdvancedMarkerWithRef({
  children,
  onMarkerClick,
  ...advancedMarkerProps
}: AdvancedMarkerWithRefProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  return (
    <AdvancedMarker
      ref={markerRef}
      onClick={() => {
        if (marker) {
          onMarkerClick(marker);
        }
      }}
      {...advancedMarkerProps}
    >
      {children}
    </AdvancedMarker>
  );
}

function MapViewportController({
  properties,
  selectedProperty,
  fitTrigger,
}: {
  properties: PropertyListing[];
  selectedProperty: PropertyListing | null;
  fitTrigger: number;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map || !selectedProperty) return;
    map.panTo({ lat: selectedProperty.lat, lng: selectedProperty.lng });
    map.setZoom(11);
  }, [map, selectedProperty]);

  useEffect(() => {
    if (!map || properties.length === 0 || fitTrigger === 0) return;
    if (properties.length === 1) {
      map.panTo({ lat: properties[0].lat, lng: properties[0].lng });
      map.setZoom(10);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    for (const p of properties) {
      bounds.extend({ lat: p.lat, lng: p.lng });
    }
    map.fitBounds(bounds, 60);
  }, [map, properties, fitTrigger]);

  return null;
}

interface PropertyMapExplorerProps {
  properties: PropertyListing[];
  selectedProperty: PropertyListing | null;
  onSelectProperty: (property: PropertyListing | null) => void;
  onOpenDetails: (property: PropertyListing) => void;
  onLaunchTour: (property: PropertyListing) => void;
  onMessageAgent: (property: PropertyListing) => void;
  onScheduleViewing: (property: PropertyListing) => void;
}

function InnerMapCanvas({
  properties,
  selectedProperty,
  onSelectProperty,
  onOpenDetails,
  onLaunchTour,
  onMessageAgent,
  onScheduleViewing,
  fitTrigger,
}: PropertyMapExplorerProps & { fitTrigger: number }) {
  const { locale, t } = useThemeLanguage();
  const status = useApiLoadingStatus();
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [selectedMarker, setSelectedMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);

  const sortedProperties = useMemo(() => {
    return [...properties]
      .sort((a, b) => b.lat - a.lat)
      .map((item, idx) => ({ ...item, baseZ: idx }));
  }, [properties]);

  const handleMarkerClick = useCallback(
    (property: PropertyListing, marker: google.maps.marker.AdvancedMarkerElement) => {
      onSelectProperty(property);
      setSelectedMarker(marker);
      setInfoOpen(true);
    },
    [onSelectProperty]
  );

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-[460px] lg:h-[540px] flex flex-col items-center justify-center p-6 text-center bg-[#F3F1EC] dark:bg-[#171715]">
        <MapPin className="w-8 h-8 text-[#9A7243] dark:text-[#C9A46C] mb-3" />
        <p className="font-display text-2xl mb-1">{t.map.unavailableTitle}</p>
        <p className="text-xs text-[#141413]/65 dark:text-[#F4F2ED]/65 max-w-md">
          {t.map.unavailableDesc}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[460px] lg:h-[540px] relative">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: 12.8797, lng: 121.774 }}
        defaultZoom={6}
        gestureHandling="greedy"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <MapViewportController
          properties={properties}
          selectedProperty={selectedProperty}
          fitTrigger={fitTrigger}
        />

        {sortedProperties.map((prop) => {
          const isSelected = selectedProperty?.id === prop.id;
          const isHovered = hoverId === prop.id;
          let zIndex = prop.baseZ;
          if (isHovered) zIndex = Z_INDEX_HOVER;
          if (isSelected) zIndex = Z_INDEX_SELECTED;

          return (
            <AdvancedMarkerWithRef
              key={prop.id}
              position={{ lat: prop.lat, lng: prop.lng }}
              zIndex={zIndex}
              onMarkerClick={(marker) => handleMarkerClick(prop, marker)}
            >
              <div
                onMouseEnter={() => setHoverId(prop.id)}
                onMouseLeave={() => setHoverId(null)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold tabular-nums shadow-md border transition-transform cursor-pointer ${
                  isSelected
                    ? 'bg-[#9A7243] text-white border-white scale-110'
                    : 'bg-[#141413] text-white border-white/30 hover:scale-105'
                }`}
              >
                {formatCurrency(prop.price, locale)}
              </div>
            </AdvancedMarkerWithRef>
          );
        })}

        {infoOpen && selectedMarker && selectedProperty && (
          <InfoWindow
            anchor={selectedMarker}
            pixelOffset={[0, -6]}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="max-w-[230px] text-[#141413] p-1">
              <img
                src={selectedProperty.imageUrl}
                alt={selectedProperty.title}
                referrerPolicy="no-referrer"
                className="w-full h-24 object-cover rounded-md mb-2"
              />
              <p className="text-[11px] text-[#141413]/65 mb-0.5">
                {selectedProperty.city}, {selectedProperty.country}
              </p>
              <h4 className="font-semibold text-sm leading-snug mb-1">
                {selectedProperty.title}
              </h4>
              <p className="font-mono text-xs font-semibold text-[#9A7243] tabular-nums mb-2">
                {formatCurrency(selectedProperty.price, locale)}
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenDetails(selectedProperty)}
                  className="flex-1 py-1.5 px-2 text-[11px] font-semibold bg-[#141413] text-white rounded hover:opacity-90 cursor-pointer"
                >
                  {t.cards.viewDetails}
                </button>
                <button
                  type="button"
                  onClick={() => onLaunchTour(selectedProperty)}
                  aria-label={t.cards.virtualTour}
                  title={t.cards.virtualTour}
                  className="p-1.5 border border-[#141413]/20 rounded hover:bg-[#141413]/5 cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onMessageAgent(selectedProperty)}
                  aria-label={t.cards.messageAgent}
                  className="p-1.5 border border-[#141413]/20 rounded hover:bg-[#141413]/5 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onScheduleViewing(selectedProperty)}
                  aria-label={t.cards.scheduleTour}
                  className="p-1.5 border border-[#141413]/20 rounded hover:bg-[#141413]/5 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function PropertyMapExplorer({
  properties,
  selectedProperty,
  onSelectProperty,
  onOpenDetails,
  onLaunchTour,
  onMessageAgent,
  onScheduleViewing,
}: PropertyMapExplorerProps) {
  const { locale, t } = useThemeLanguage();
  const [fitTrigger, setFitTrigger] = useState(1);

  return (
    <section
      id="map-explorer"
      className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20 border-t border-[#141413]/10 dark:border-[#F4F2ED]/10"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium text-[#9A7243] dark:text-[#C9A46C] mb-1">
            {t.map.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium">
            {t.map.sectionTitle}
          </h2>
          <p className="text-sm text-[#141413]/70 dark:text-[#F4F2ED]/70 mt-1 max-w-2xl">
            {t.map.sectionSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onSelectProperty(null);
            setFitTrigger((n) => n + 1);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-[#141413]/20 dark:border-[#F4F2ED]/20 rounded-lg hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Maximize className="w-3.5 h-3.5" />
          <span>{t.map.centerOnList}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#141413]/12 dark:border-[#F4F2ED]/12 rounded-2xl overflow-hidden bg-white dark:bg-[#171715]">
        {/* Interactive Google Map Canvas */}
        <div className="lg:col-span-8">
          {MAPS_API_KEY ? (
            <APIProvider
              apiKey={MAPS_API_KEY}
              libraries={['marker']}
              language={locale === 'en' ? 'en' : 'fil'}
              region="PH"
            >
              <InnerMapCanvas
                properties={properties}
                selectedProperty={selectedProperty}
                onSelectProperty={onSelectProperty}
                onOpenDetails={onOpenDetails}
                onLaunchTour={onLaunchTour}
                onMessageAgent={onMessageAgent}
                onScheduleViewing={onScheduleViewing}
                fitTrigger={fitTrigger}
              />
            </APIProvider>
          ) : (
            <div className="w-full h-[460px] lg:h-[540px] flex flex-col items-center justify-center p-6 text-center bg-[#F3F1EC] dark:bg-[#171715]">
              <MapPin className="w-8 h-8 text-[#9A7243] dark:text-[#C9A46C] mb-3" />
              <p className="font-display text-2xl mb-1">{t.map.missingKeyNotice}</p>
            </div>
          )}
        </div>

        {/* Synchronized Location Directory */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#141413]/10 dark:border-[#F4F2ED]/10 max-h-[540px] overflow-y-auto divide-y divide-[#141413]/10 dark:divide-[#F4F2ED]/10">
          {properties.map((prop) => {
            const active = selectedProperty?.id === prop.id;
            return (
              <div
                key={prop.id}
                onClick={() => onSelectProperty(prop)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProperty(prop);
                  }
                }}
                className={`p-4 flex items-center gap-3.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F3F1EC] dark:bg-[#22211E]'
                    : 'hover:bg-[#FAF9F6] dark:hover:bg-[#1D1C19]'
                }`}
              >
                <img
                  src={prop.imageUrl}
                  alt={prop.title}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover shrink-0 bg-[#F3F1EC] dark:bg-[#22211E]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-[#141413]/60 dark:text-[#F4F2ED]/60 truncate">
                    {prop.locationLabel}
                  </p>
                  <h3 className="font-display text-lg font-medium truncate">
                    {prop.title}
                  </h3>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <span className="font-mono text-xs font-medium text-[#9A7243] dark:text-[#C9A46C] tabular-nums">
                      {formatCurrency(prop.price, locale)}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenDetails(prop);
                        }}
                        className="text-[11px] font-semibold text-[#9A7243] dark:text-[#C9A46C] hover:underline cursor-pointer"
                      >
                        {t.cards.viewDetails}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onLaunchTour(prop);
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-medium hover:underline cursor-pointer"
                      >
                        <Compass className="w-3 h-3" />
                        <span>{t.common.tour}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
