import type { PropertyListing } from '../types/realestate';

// Exact generated asset paths from Phase 1 batch
export const ASSET_IMAGES = {
  cliffsideVilla: '/src/assets/images/hero_cliffside_villa_1796642032759.jpg',
  penthouseLiving: '/src/assets/images/tour_penthouse_living_1796642032901.jpg',
  limestoneEstate: '/src/assets/images/listing_limestone_estate_1796642034217.jpg',
  alpineResidence: '/src/assets/images/listing_alpine_residence_1796642032386.jpg',
  coastalVilla: '/src/assets/images/listing_coastal_villa_1796642033028.jpg',
  courtyardTownhouse: '/src/assets/images/listing_courtyard_townhouse_1796642032965.jpg',
} as const;

// Blueprint constraints synchronized verbatim with firebase-blueprint.json
export const BLUEPRINT_LIMITS = {
  titleMin: 3,
  titleMax: 140,
  locationMax: 120,
  cityMax: 80,
  countryMax: 80,
  descriptionMax: 1500,
  messageMax: 1000,
  idPattern: /^[a-zA-Z0-9_-]+$/,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
} as const;

export const CURATED_PORTFOLIO: PropertyListing[] = [
  {
    id: 'estate-elnido-cliffside',
    title: 'Villa Amihan Cliffside Sanctuary',
    locationLabel: 'El Nido, Palawan, Philippines',
    city: 'El Nido',
    country: 'Philippines',
    price: 485000000,
    propertyType: 'villa',
    bedrooms: 6,
    bathrooms: 8,
    sqft: 9400,
    lat: 11.1956,
    lng: 119.4013,
    status: 'active',
    featured: true,
    hasVirtualTour: true,
    imageUrl: ASSET_IMAGES.cliffsideVilla,
    description:
      'Cantilevered above Bacuit Bay limestone cliffs in Palawan, Villa Amihan pairs warm coral stone piers with disappearing acoustic glass walls and a 22-meter zero-edge saltwater infinity pool.',
    highlights: [
      '22m cantilevered infinity pool',
      'Private Bacuit Bay cove access',
      'Helipad & private boat jetty',
      'Typhoon-rated bronze glazing',
    ],
    amenities: [
      {
        category: 'wellness',
        items: [
          '22m heated saltwater infinity pool',
          'Cliffside cold plunge & outdoor rain shower',
          'Private dive gear & kayak storage room',
        ],
      },
      {
        category: 'interior',
        items: [
          'Show kitchen & dedicated wet service kitchen',
          'Smart lighting, acoustic audio & climate scenes',
          'Ocean-facing primary suite with dressing gallery',
        ],
      },
      {
        category: 'security',
        items: [
          '100% standby diesel genset & solar microgrid',
          'Typhoon-rated anodized bronze glass walls',
          'Reverse-osmosis water filtration & cistern',
        ],
      },
      {
        category: 'grounds',
        items: [
          'Private helipad & deep-water boat mooring',
          'Caretaker villa & 3-vehicle covered port',
          'Direct private stairway to secluded cove',
        ],
      },
    ],
    agentId: 'advisor-isabela-santos',
    agentName: 'Isabela Santos',
    isCuratedShowcase: true,
    tourRooms: [
      {
        id: 'pacific-terrace',
        name: 'Bacuit Bay Infinity Terrace',
        dimensions: '84 ft × 26 ft',
        materials: 'Honed Romblon Marble & Blackened Bronze',
        imageUrl: ASSET_IMAGES.cliffsideVilla,
        hotspots: [
          {
            id: 'hs-pool',
            xPercent: 62,
            yPercent: 74,
            label: 'Zero-Edge Saltwater Basin',
            detail: 'Basalt-lined infinity edge cantilevered 18 feet over the Palawan coastal bluff.',
          },
          {
            id: 'hs-pavilion',
            xPercent: 58,
            yPercent: 48,
            label: 'Retractable Glass Great Room',
            detail: 'Motorized 14-foot acoustic glass panels open seamlessly onto the sea terrace.',
          },
          {
            id: 'hs-upper',
            xPercent: 56,
            yPercent: 28,
            label: 'Primary Horizon Suite',
            detail: '270-degree unobstructed Sulu Sea sunset exposure with private plunge deck.',
          },
        ],
      },
      {
        id: 'great-salon',
        name: 'Double-Height Sky Salon',
        dimensions: '46 ft × 32 ft',
        materials: 'Honed Travertine, Narra Timber & Bouclé',
        imageUrl: ASSET_IMAGES.penthouseLiving,
        hotspots: [
          {
            id: 'hs-hearth',
            xPercent: 80,
            yPercent: 55,
            label: 'Monolithic Stone Feature Wall',
            detail: '22-foot continuous book-matched natural limestone centerpiece.',
          },
          {
            id: 'hs-chandelier',
            xPercent: 52,
            yPercent: 25,
            label: 'Bespoke Bronze Lighting Array',
            detail: 'Hand-patinated architectural brass suspension lighting on smart scenes.',
          },
        ],
      },
    ],
  },
  {
    id: 'estate-bgc-penthouse',
    title: 'Horizon Duplex at Bonifacio High Street',
    locationLabel: 'Bonifacio Global City, Taguig, Metro Manila',
    city: 'Taguig',
    country: 'Philippines',
    price: 620000000,
    propertyType: 'penthouse',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 7150,
    lat: 14.5508,
    lng: 121.0503,
    status: 'active',
    featured: true,
    hasVirtualTour: true,
    imageUrl: ASSET_IMAGES.penthouseLiving,
    description:
      'Spanning the top two sky levels with a private elevator lobby in BGC, this double-height penthouse commands 360-degree views across Manila Golf, Makati skyline, and Laguna de Bay.',
    highlights: [
      '22 ft double-height great room',
      'Private keyed elevator foyer',
      '1,200-bottle climate wine vault',
      '4 reserved VIP basement bays',
    ],
    amenities: [
      {
        category: 'wellness',
        items: [
          'Private sky plunge terrace overlooking Manila Golf',
          'Resident access to 25m heated tower lap pool',
          'Private wellness gym & steam room suite',
        ],
      },
      {
        category: 'interior',
        items: [
          '1,200-bottle climate-controlled wine vault',
          'European Gaggenau show & wet chef kitchens',
          'Custom library mezzanine & private cinema lounge',
        ],
      },
      {
        category: 'security',
        items: [
          'Keycard-locked private high-speed elevator foyer',
          '24/7 BGC diplomatic concierge & CCTV perimeter',
          'Triple-pane UV acoustic glazing & full genset backup',
        ],
      },
      {
        category: 'grounds',
        items: [
          '4 reserved VIP basement parking bays + EV chargers',
          'Dedicated service elevator & staff quarters',
          'Direct High Street South luxury retail access',
        ],
      },
    ],
    agentId: 'advisor-rafael-reyes',
    agentName: 'Rafael Reyes',
    isCuratedShowcase: true,
    tourRooms: [
      {
        id: 'sky-salon',
        name: 'Double-Height BGC Sky Salon',
        dimensions: '52 ft × 34 ft',
        materials: 'Honed Travertine, Belgian Linen & Bronze',
        imageUrl: ASSET_IMAGES.penthouseLiving,
        hotspots: [
          {
            id: 'hs-skyline',
            xPercent: 18,
            yPercent: 45,
            label: 'Makati Skyline Curtain Wall',
            detail: 'Triple-pane UV acoustic glazing overlooking Metro Manila and Manila Bay.',
          },
          {
            id: 'hs-mezzanine',
            xPercent: 68,
            yPercent: 24,
            label: 'Cantilevered Library Mezzanine',
            detail: 'Private executive study gallery suspended above the main entertaining floor.',
          },
        ],
      },
      {
        id: 'atrium-courtyard',
        name: 'Private Conservatory Gallery',
        dimensions: '30 ft × 24 ft',
        materials: 'Blackened Steel & Philippine Narra',
        imageUrl: ASSET_IMAGES.courtyardTownhouse,
        hotspots: [
          {
            id: 'hs-stair',
            xPercent: 18,
            yPercent: 40,
            label: 'Sculptural Hardwood Staircase',
            detail: 'Floating cantilevered timber treads with ultra-clear low-iron glass.',
          },
        ],
      },
    ],
  },
  {
    id: 'estate-nuvali-limestone',
    title: 'Ayala Westgrove Limestone Compound',
    locationLabel: 'Silang–Santa Rosa, Cavite / Laguna, Philippines',
    city: 'Santa Rosa',
    country: 'Philippines',
    price: 285000000,
    propertyType: 'estate',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 8200,
    lat: 14.2345,
    lng: 121.0457,
    status: 'active',
    featured: true,
    hasVirtualTour: true,
    imageUrl: ASSET_IMAGES.limestoneEstate,
    description:
      'Set across a half-hectare corner estate south of Metro Manila, this serene limestone and molave timber compound frames a central reflecting courtyard and heritage acacia trees.',
    highlights: [
      '4,800 sqm private corner lot',
      'Central reflecting pool courtyard',
      'Show kitchen & full service wing',
      'Detached architectural guest pavilion',
    ],
    amenities: [
      {
        category: 'wellness',
        items: [
          '20m dark basalt lap & reflecting courtyard pool',
          'Poolside outdoor shower & shaded massage lanai',
          'Cross-ventilated breezy garden pavilion',
        ],
      },
      {
        category: 'interior',
        items: [
          'Molave hardwood ceilings & double-height living hall',
          'Show kitchen plus enclosed wet/dirty kitchen',
          'Ground-floor senior & guest suites with garden access',
        ],
      },
      {
        category: 'security',
        items: [
          '40 kVA automatic standby silent generator',
          'Rainwater harvesting cistern & pressurized filtration',
          'Dual-gated Ayala Westgrove 24/7 roving security',
        ],
      },
      {
        category: 'grounds',
        items: [
          '8-car covered motor court with EV charging',
          'Detached 2-bedroom guest casita & driver lounge',
          'Heritage acacia lawn & organic fruit orchard',
        ],
      },
    ],
    agentId: 'advisor-isabela-santos',
    agentName: 'Isabela Santos',
    isCuratedShowcase: true,
    tourRooms: [
      {
        id: 'reflecting-courtyard',
        name: 'Central Reflecting Courtyard',
        dimensions: '68 ft × 50 ft',
        materials: 'Natural Limestone & Kiln-Dried Cedar',
        imageUrl: ASSET_IMAGES.limestoneEstate,
        hotspots: [
          {
            id: 'hs-mirror-pool',
            xPercent: 46,
            yPercent: 72,
            label: 'Architectural Reflecting Basin',
            detail: 'Zero-edge dark basalt basin cooling the cross-ventilated courtyard.',
          },
          {
            id: 'hs-kitchen-wing',
            xPercent: 75,
            yPercent: 42,
            label: 'Culinary Pavilion',
            detail: 'Indoor-outdoor chef kitchen opening directly to the limestone lanai.',
          },
        ],
      },
      {
        id: 'nuvali-salon',
        name: 'Double-Height Limestone Living Hall',
        dimensions: '48 ft × 30 ft',
        materials: 'Honed Limestone, Molave & Natural Linen',
        imageUrl: ASSET_IMAGES.penthouseLiving,
        hotspots: [
          {
            id: 'hs-nuvali-hearth',
            xPercent: 78,
            yPercent: 56,
            label: 'Monolithic Hearth Core',
            detail: 'Carved stone lounge wall anchored beside garden-facing glazing.',
          },
        ],
      },
    ],
  },
  {
    id: 'estate-baguio-chalet',
    title: 'Camp John Hay Pine Ridge Chalet',
    locationLabel: 'Camp John Hay, Baguio City, Benguet',
    city: 'Baguio',
    country: 'Philippines',
    price: 195000000,
    propertyType: 'chalet',
    bedrooms: 6,
    bathrooms: 7,
    sqft: 6850,
    lat: 16.3976,
    lng: 120.6122,
    status: 'active',
    featured: false,
    hasVirtualTour: true,
    imageUrl: ASSET_IMAGES.alpineResidence,
    description:
      'Elevated at 1,500 meters amidst Benguet pine forests, this charred-timber and Cordillera slate mountain residence offers crisp year-round climate and misty valley panoramas.',
    highlights: [
      '1,500m elevation pine ridge views',
      'Cordillera slate & cedar terrace',
      'Private wellness sauna & fireplace',
      'Solar + backup hybrid power system',
    ],
    amenities: [
      {
        category: 'wellness',
        items: [
          'Finnish cedar dry sauna & heated jacuzzi deck',
          'Natural pine air cross-ventilation & meditation deck',
          'Cordillera stone outdoor fire pit lounge',
        ],
      },
      {
        category: 'interior',
        items: [
          'Radiant hydronic heated oak & slate floors',
          'Wood-burning Cordillera stone hearth fireplace',
          'Heated master bath with valley-view soaking tub',
        ],
      },
      {
        category: 'security',
        items: [
          'Roof-integrated solar array with LiFePO4 battery bank',
          'Mitered double-glazed mist & storm insulation windows',
          'Camp John Hay gated 24/7 estate security',
        ],
      },
      {
        category: 'grounds',
        items: [
          '4-car heated driveway & covered portico',
          'Landscaped Benguet pine sanctuary gardens',
          'Dedicated caretaker & driver wing',
        ],
      },
    ],
    agentId: 'advisor-camille-mendoza',
    agentName: 'Camille Mendoza',
    isCuratedShowcase: true,
    tourRooms: [
      {
        id: 'alpine-terrace',
        name: 'Cordillera Mist Slate Terrace',
        dimensions: '48 ft × 24 ft',
        materials: 'Charred Timber, Cordillera Slate & Steel',
        imageUrl: ASSET_IMAGES.alpineResidence,
        hotspots: [
          {
            id: 'hs-corner-glass',
            xPercent: 32,
            yPercent: 34,
            label: 'Frameless Corner Glass Suite',
            detail: 'Mitered acoustic glazing framing morning mist across the pine canopy.',
          },
          {
            id: 'hs-firepit',
            xPercent: 64,
            yPercent: 68,
            label: 'Cordillera Stone Fire Lounge',
            detail: 'Recessed outdoor hearth deck designed for cool Baguio evenings.',
          },
        ],
      },
      {
        id: 'baguio-hearth-room',
        name: 'Timber & Stone Fireside Gallery',
        dimensions: '40 ft × 26 ft',
        materials: 'Benguet Pine, Smoked Oak & Cordillera Slate',
        imageUrl: ASSET_IMAGES.penthouseLiving,
        hotspots: [
          {
            id: 'hs-baguio-mantel',
            xPercent: 76,
            yPercent: 52,
            label: 'Mountain Hearth Wall',
            detail: 'Radiant limestone hearth warming the main ridge entertaining salon.',
          },
        ],
      },
    ],
  },
  {
    id: 'estate-panglao-coastal',
    title: 'Villa Boholana Seafront Estate',
    locationLabel: 'Panglao Island, Bohol, Philippines',
    city: 'Panglao',
    country: 'Philippines',
    price: 340000000,
    propertyType: 'villa',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 5900,
    lat: 9.5789,
    lng: 123.7453,
    status: 'active',
    featured: false,
    hasVirtualTour: true,
    imageUrl: ASSET_IMAGES.coastalVilla,
    description:
      'Perched above crystal-clear Visayan waters on Panglao Island, this coastal stone villa weaves shaded hardwood pergolas, tropical gardens, and a cliffside sea infinity pool.',
    highlights: [
      'Direct Bohol Sea beachfront cove',
      'Shaded tropical hardwood pergola',
      '15 minutes to Panglao Airport',
      'Detached two-bedroom guest casita',
    ],
    amenities: [
      {
        category: 'wellness',
        items: [
          'Mosaic sea-edge infinity pool overlooking Bohol Sea',
          'Private white-sand beachfront lounging cabana',
          'Outdoor coral-stone soaking tub & rain shower',
        ],
      },
      {
        category: 'interior',
        items: [
          'Yakal hardwood dining pergola for 14 guests',
          'Coral limestone interiors with silent inverter cooling',
          'Separate two-bedroom ocean-view guest casita',
        ],
      },
      {
        category: 'security',
        items: [
          'Solar hot water & automatic 50 kVA genset',
          'Coastal hurricane shutters & marine-grade bronze hardware',
          'Private perimeter wall with smart CCTV monitoring',
        ],
      },
      {
        category: 'grounds',
        items: [
          'Direct boat tender mooring & paddleboard dock',
          'Bougainvillea & coconut palm manicured grounds',
          'Covered 4-car court 15 min from Panglao Airport',
        ],
      },
    ],
    agentId: 'advisor-camille-mendoza',
    agentName: 'Camille Mendoza',
    isCuratedShowcase: true,
    tourRooms: [
      {
        id: 'sea-pergola',
        name: 'Bohol Sea Pergola & Pool',
        dimensions: '62 ft × 30 ft',
        materials: 'Coral Limestone & Aged Yakal Hardwood',
        imageUrl: ASSET_IMAGES.coastalVilla,
        hotspots: [
          {
            id: 'hs-sea-pool',
            xPercent: 66,
            yPercent: 72,
            label: 'Visayan Infinity Pool',
            detail: 'Hand-laid mosaic basin aligned with the Bohol Sea horizon.',
          },
          {
            id: 'hs-pergola',
            xPercent: 38,
            yPercent: 58,
            label: 'Bougainvillea Lounge Pergola',
            detail: 'Crafted timber canopy designed for breezy sunset dining.',
          },
        ],
      },
      {
        id: 'panglao-ocean-terrace',
        name: 'Sunset Coastal Horizon Deck',
        dimensions: '56 ft × 22 ft',
        materials: 'Weathered Yakal, Coral Stone & Bronze',
        imageUrl: ASSET_IMAGES.cliffsideVilla,
        hotspots: [
          {
            id: 'hs-panglao-deck',
            xPercent: 60,
            yPercent: 70,
            label: 'Seafront Plunge Overlook',
            detail: 'Cantilevered limestone edge gazing westward over the Bohol Sea.',
          },
        ],
      },
    ],
  },
  {
    id: 'estate-forbes-courtyard',
    title: 'Forbes Park Atrium Residence',
    locationLabel: 'North Forbes Park, Makati, Metro Manila',
    city: 'Makati',
    country: 'Philippines',
    price: 780000000,
    propertyType: 'townhouse',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 6650,
    lat: 14.5542,
    lng: 121.0338,
    status: 'pending',
    featured: false,
    hasVirtualTour: true,
    imageUrl: ASSET_IMAGES.courtyardTownhouse,
    description:
      'Located inside Makati’s premier gated enclave, this serene architectural residence unites board-formed concrete, blackened steel glazing, and a private shaded courtyard sanctuary.',
    highlights: [
      'Gated Forbes Park enclave',
      'Retractable blackened steel walls',
      'Private plunge spa & courtyard',
      'Skylit double-height art gallery',
    ],
    amenities: [
      {
        category: 'wellness',
        items: [
          'Heated basalt courtyard plunge pool & hydro-spa',
          'Private gym & acoustic wellness studio',
          'Tranquil bamboo & fern interior garden sanctuary',
        ],
      },
      {
        category: 'interior',
        items: [
          'Museum-grade UV-filtered art gallery atrium',
          'Chef kitchen + dedicated catering & dirty kitchen',
          'Residential elevator serving all three levels',
        ],
      },
      {
        category: 'security',
        items: [
          'Forbes Park Association triple-tier village security',
          'Soundproof blackened steel & low-iron glazing',
          'Full-estate silent generator & smart home automation',
        ],
      },
      {
        category: 'grounds',
        items: [
          'Subterranean 6-car gallery garage with EV bays',
          'Dedicated security guard house & driver lounge',
          '5 minutes to Makati CBD & Manila Polo Club',
        ],
      },
    ],
    agentId: 'advisor-rafael-reyes',
    agentName: 'Rafael Reyes',
    isCuratedShowcase: true,
    tourRooms: [
      {
        id: 'tsubo-niwa',
        name: 'Courtyard & Living Gallery',
        dimensions: '42 ft × 28 ft',
        materials: 'Architectural Concrete, Smoked Walnut & Steel',
        imageUrl: ASSET_IMAGES.courtyardTownhouse,
        hotspots: [
          {
            id: 'hs-garden',
            xPercent: 72,
            yPercent: 55,
            label: 'Private Interior Garden',
            detail: 'Lush shaded fern courtyard with granite water feature and natural cooling.',
          },
          {
            id: 'hs-skylight',
            xPercent: 22,
            yPercent: 18,
            label: 'Clerestory Lightwell',
            detail: 'Diffused north-facing skylight illuminating the sculptural stair core.',
          },
        ],
      },
      {
        id: 'forbes-reflecting-pavilion',
        name: 'Private Garden Reflecting Lanai',
        dimensions: '54 ft × 32 ft',
        materials: 'Board-Formed Concrete & Basalt Pool Stone',
        imageUrl: ASSET_IMAGES.limestoneEstate,
        hotspots: [
          {
            id: 'hs-forbes-lanai',
            xPercent: 52,
            yPercent: 68,
            label: 'Quiet Garden Reflecting Pool',
            detail: 'Acoustically shielded courtyard oasis inside North Forbes Park.',
          },
        ],
      },
    ],
  },
];

export function formatCurrency(amount: number, locale: string = 'en'): string {
  const intlLocale = locale === 'en' ? 'en-PH' : 'fil-PH';
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(amount);
}
