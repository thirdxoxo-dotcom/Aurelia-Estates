import type { AmenityGroup, Locale, PropertyListing, PropertyType } from '../types/realestate';

interface LocalizedHotspotCopy {
  label: string;
  detail: string;
}

interface LocalizedRoomCopy {
  name: string;
  materials: string;
  hotspots: Record<string, LocalizedHotspotCopy>;
}

interface LocalizedPropertyCopy {
  title: string;
  description: string;
  highlights: string[];
  amenities?: AmenityGroup[];
  rooms?: Record<string, LocalizedRoomCopy>;
}

const PROPERTY_TRANSLATIONS: Record<Exclude<Locale, 'en'>, Record<string, LocalizedPropertyCopy>> = {
  tl: {
    'estate-elnido-cliffside': {
      title: 'Villa Amihan Santuwaryo sa Talampas',
      description:
        'Nakapatong sa mga talampas ng Bacuit Bay sa Palawan, pinagsasama ng Villa Amihan ang bato mula sa korales, acoustic glass na pader, at 22-metrong saltwater infinity pool.',
      highlights: [
        '22m na cantilevered infinity pool',
        'Pribadong daungan sa Bacuit Bay',
        'Helipad at pribadong pantalan',
        'Matibay na bronze glazing kontra bagyo',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            '22m na pinainitang saltwater infinity pool',
            'Cold plunge sa talampas at panlabas na rain shower',
            'Pribadong silid para sa gamit sa dive at kayak',
          ],
        },
        {
          category: 'interior',
          items: [
            'Show kitchen at nakahiwalay na dirty/service kitchen',
            'Smart lighting, acoustic audio at kontrol ng klima',
            'Primary suite na nakaharap sa dagat na may dressing room',
          ],
        },
        {
          category: 'security',
          items: [
            '100% standby diesel generator at solar microgrid',
            'Matibay na anodized bronze glass walls kontra bagyo',
            'Reverse-osmosis water filtration at malaking tangke',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Pribadong helipad at malalim na pantalan ng bangka',
            'Villa ng tagapangalaga at 3-sasakyang garahe',
            'Direktang pribadong hagdan patungo sa tagong baybayin',
          ],
        },
      ],
      rooms: {
        'pacific-terrace': {
          name: 'Bacuit Bay Infinity Terrace',
          materials: 'Pinakinis na Marmol ng Romblon at Maitim na Bronse',
          hotspots: {
            'hs-pool': {
              label: 'Zero-Edge Saltwater Pool',
              detail: 'Infinity pool na yari sa basalt na nakausli nang 18 talampakan sa talampas ng Palawan.',
            },
            'hs-pavilion': {
              label: 'Nabubuksang Salas na Salamin',
              detail: 'De-motor na 14-foot acoustic glass panels na bumubukas patungo sa terasa ng dagat.',
            },
            'hs-upper': {
              label: 'Pangunahing Horizon Suite',
              detail: '270-digring tanawin ng paglubog ng araw sa Sulu Sea na may pribadong plunge deck.',
            },
          },
        },
        'great-salon': {
          name: 'Mataas na Sky Salon',
          materials: 'Pinakinis na Travertine, Kahoy ng Narra at Bouclé',
          hotspots: {
            'hs-hearth': {
              label: 'Pader na Bato (Monolithic Feature Wall)',
              detail: '22-talampakang tuloy-tuloy na natural limestone centerpiece.',
            },
            'hs-chandelier': {
              label: 'Pasadyang Ilaw na Bronse',
              detail: 'Gawang-kamay na architectural brass suspension lighting na may smart scenes.',
            },
          },
        },
      },
    },
    'estate-bgc-penthouse': {
      title: 'Horizon Duplex sa Bonifacio High Street',
      description:
        'Sumasaklaw sa dalawang pinakamataas na palapag na may pribadong elevator sa BGC, tampok ang 360-digring tanawin ng Manila Golf, Makati skyline, at Laguna de Bay.',
      highlights: [
        '22 ft na mataas na pangunahing salas',
        'Pribadong may-susihang elevator foyer',
        '1,200-boteng wine vault na may kontroladong klima',
        '4 na nakalaang VIP parking slot',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Pribadong sky plunge terrace na nakatanaw sa Manila Golf',
            'Access ng residente sa 25m pinainitang lap pool ng tore',
            'Pribadong wellness gym at steam room suite',
          ],
        },
        {
          category: 'interior',
          items: [
            '1,200-boteng wine vault na may kontroladong temperatura',
            'European Gaggenau show kitchen at wet chef kitchen',
            'Pasadyang library mezzanine at pribadong sinehan',
          ],
        },
        {
          category: 'security',
          items: [
            'Keycard-locked na pribadong high-speed elevator foyer',
            '24/7 BGC diplomatic concierge at CCTV sa paligid',
            'Triple-pane UV acoustic glass at buong backup generator',
          ],
        },
        {
          category: 'grounds',
          items: [
            '4 na nakalaang VIP basement parking at EV charger',
            'Hiwalay na service elevator at silid ng kasambahay',
            'Direktang daan sa marangyang pamilihan ng High Street South',
          ],
        },
      ],
      rooms: {
        'sky-salon': {
          name: 'Double-Height BGC Sky Salon',
          materials: 'Pinakinis na Travertine, Belgian Linen at Bronse',
          hotspots: {
            'hs-skyline': {
              label: 'Bintanang Nakaharap sa Makati Skyline',
              detail: 'Triple-pane UV acoustic glazing na nakatanaw sa Metro Manila at Manila Bay.',
            },
            'hs-mezzanine': {
              label: 'Nakausling Library Mezzanine',
              detail: 'Pribadong silid-aralan na nakalutang sa itaas ng pangunahing salas.',
            },
          },
        },
        'atrium-courtyard': {
          name: 'Pribadong Conservatory Gallery',
          materials: 'Maitim na Bakal at Pilipinong Narra',
          hotspots: {
            'hs-stair': {
              label: 'Iskultural na Hagdanang Kahoy',
              detail: 'Nakabiting kahoy na baitang na may napakalinaw na low-iron glass.',
            },
          },
        },
      },
    },
    'estate-nuvali-limestone': {
      title: 'Ayala Westgrove Limestone Compound',
      description:
        'Nakatayo sa kalahating ektaryang lote sa timog ng Metro Manila, pinag-uugnay ng tahimik na tahanang ito ang limestone, kahoy ng molave, at gitnang patyo ng tubig.',
      highlights: [
        '4,800 sqm na pribadong corner lot',
        'Gitnang patyo na may reflecting pool',
        'Show kitchen at kumpletong service wing',
        'Hiwalay na guest pavilion',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            '20m na maitim na basalt lap at reflecting courtyard pool',
            'Panlabas na shower sa tabi ng pool at malilim na massage lanai',
            'Maaliwalas at mahanging pavilion sa hardin',
          ],
        },
        {
          category: 'interior',
          items: [
            'Kisameng kahoy na molave at mataas na living hall',
            'Show kitchen na may saradong wet/dirty kitchen',
            'Silid sa unang palapag para sa senior at bisita',
          ],
        },
        {
          category: 'security',
          items: [
            '40 kVA awtomatikong tahimik na standby generator',
            'Tangke ng tubig-ulan at pressurized water filtration',
            'Dalawahang gate na 24/7 roving security ng Ayala Westgrove',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Malawak na garahe para sa 8 sasakyan na may EV charging',
            'Hiwalay na 2-silid na guest casita at driver lounge',
            'Hardin ng matatandang akasya at taniman ng prutas',
          ],
        },
      ],
      rooms: {
        'reflecting-courtyard': {
          name: 'Gitnang Reflecting Courtyard',
          materials: 'Natural na Limestone at Cedar na Pinatuyo sa Pugon',
          hotspots: {
            'hs-mirror-pool': {
              label: 'Architectural Reflecting Basin',
              detail: 'Maitim na basalt pool na nagpapalamig sa maaliwalas na patyo.',
            },
            'hs-kitchen-wing': {
              label: 'Pavilion ng Kusina',
              detail: 'Indoor-outdoor chef kitchen na nakabukas diretso sa limestone lanai.',
            },
          },
        },
        'nuvali-salon': {
          name: 'Mataas na Limestone Living Hall',
          materials: 'Pinakinis na Limestone, Molave at Natural Linen',
          hotspots: {
            'hs-nuvali-hearth': {
              label: 'Monolithic Hearth Core',
              detail: 'Inukit na batong pader sa tabi ng malalaking bintana ng hardin.',
            },
          },
        },
      },
    },
    'estate-baguio-chalet': {
      title: 'Camp John Hay Pine Ridge Chalet',
      description:
        'Matatagpuan sa taas na 1,500 metro sa gitna ng kagubatan ng pino sa Benguet, handog ng tahanang ito ang malamig na klima at malawak na tanawin ng lambak.',
      highlights: [
        'Tanawin ng mga pino sa 1,500m taas',
        'Terasa ng Cordillera slate at cedar',
        'Pribadong sauna at fireplace',
        'Solar + hybrid backup power system',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Finnish cedar dry sauna at pinainitang jacuzzi deck',
            'Preskong hangin ng pino at meditation deck',
            'Cordillera stone outdoor fire pit lounge',
          ],
        },
        {
          category: 'interior',
          items: [
            'Pinainitang sahig na kahoy ng oak at Cordillera slate',
            'Tradisyonal na dapugan (fireplace) na yari sa bato',
            'Pinainitang master bath na may bathtub sa tabi ng tanawin',
          ],
        },
        {
          category: 'security',
          items: [
            'Solar panels sa bubong na may LiFePO4 battery bank',
            'Double-glazed na bintanang panlaban sa hamog at bagyo',
            '24/7 gated security sa loob ng Camp John Hay',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Garahe para sa 4 na sasakyan na may silungan',
            'Hardin ng mga punong pino ng Benguet',
            'Nakalaang silid ng tagapangalaga at drayber',
          ],
        },
      ],
      rooms: {
        'alpine-terrace': {
          name: 'Terasang Slate ng Cordillera',
          materials: 'Sunog na Kahoy, Cordillera Slate at Bakal',
          hotspots: {
            'hs-corner-glass': {
              label: 'Frameless Corner Glass Suite',
              detail: 'Salaping salamin na nakaharap sa hamog ng umaga sa mga punong pino.',
            },
            'hs-firepit': {
              label: 'Cordillera Stone Fire Lounge',
              detail: 'Panlabas na dapugan na idinisenyo para sa malamig na gabi sa Baguio.',
            },
          },
        },
        'baguio-hearth-room': {
          name: 'Silid na Kahoy at Bato',
          materials: 'Pino ng Benguet, Smoked Oak at Cordillera Slate',
          hotspots: {
            'hs-baguio-mantel': {
              label: 'Pader ng Dapugan sa Bundok',
              detail: 'Mainit na limestone hearth sa pangunahing salas sa tuktok ng gulod.',
            },
          },
        },
      },
    },
    'estate-panglao-coastal': {
      title: 'Villa Boholana Tabing-Dagat na Ari-arian',
      description:
        'Nakatanaw sa malinaw na dagat ng Visayas sa Panglao Island, pinagsasama ng coastal villa na ito ang mga hardwood pergola, tropikal na hardin, at infinity pool sa tabi ng bangin.',
      highlights: [
        'Direktang pribadong baybayin sa Bohol Sea',
        'Malilim na tropical hardwood pergola',
        '15 minuto patungong Panglao Airport',
        'Hiwalay na two-bedroom guest casita',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Mosaic infinity pool sa tabi ng bangin nakatanaw sa Bohol Sea',
            'Pribadong kubol sa puting buhangin ng baybayin',
            'Panlabas na coral-stone soaking tub at rain shower',
          ],
        },
        {
          category: 'interior',
          items: [
            'Kainan sa ilalim ng yakal pergola para sa 14 na bisita',
            'Dingding na coral limestone na may tahimik na inverter aircon',
            'Hiwalay na two-bedroom ocean-view guest casita',
          ],
        },
        {
          category: 'security',
          items: [
            'Solar hot water system at awtomatikong 50 kVA generator',
            'Matibay na bronze hardware at pananggalang sa bagyo',
            'Pribadong bakod na may smart CCTV monitoring',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Direktang daungan ng bangka at paddleboard dock',
            'Alagang hardin ng bougainvillea at mga niyog',
            'Garahe para sa 4 na sasakyan, 15 min mula Panglao Airport',
          ],
        },
      ],
      rooms: {
        'sea-pergola': {
          name: 'Pergola at Pool sa Bohol Sea',
          materials: 'Coral Limestone at Matandang Kahoy ng Yakal',
          hotspots: {
            'hs-sea-pool': {
              label: 'Visayan Infinity Pool',
              detail: 'Gawang-kamay na mosaic pool na nakatutok sa abot-tanaw ng Bohol Sea.',
            },
            'hs-pergola': {
              label: 'Pergola sa Hardin ng Bougainvillea',
              detail: 'Maaliwalas na kahoy na silungan para sa hapunan sa paglubog ng araw.',
            },
          },
        },
        'panglao-ocean-terrace': {
          name: 'Terasa sa Tabing-Dagat sa Paglubog ng Araw',
          materials: 'Matandang Yakal, Coral Stone at Bronse',
          hotspots: {
            'hs-panglao-deck': {
              label: 'Tanawan sa Dagat Bohol',
              detail: 'Nakausling limestone deck na nakaharap sa kanluran ng Bohol Sea.',
            },
          },
        },
      },
    },
    'estate-forbes-courtyard': {
      title: 'Forbes Park Atrium na Tahanan',
      description:
        'Matatagpuan sa loob ng pinakapremyadong eksklusibong subdibisyon sa Makati, pinagsasama ng tahanang ito ang board-formed concrete, blackened steel, at pribadong luntiang patyo.',
      highlights: [
        'Eksklusibong gated Forbes Park',
        'Nabubuksang blackened steel walls',
        'Pribadong plunge spa at patyo',
        'Mataas na art gallery na may skylight',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Pinainitang basalt courtyard plunge pool at hydro-spa',
            'Pribadong gym at acoustic wellness studio',
            'Tahimik na panloob na hardin ng kawayan at pako',
          ],
        },
        {
          category: 'interior',
          items: [
            'Atrium art gallery na may UV-filtered na liwanag',
            'Chef kitchen at hiwalay na catering at dirty kitchen',
            'Pribadong elevator para sa lahat ng tatlong palapag',
          ],
        },
        {
          category: 'security',
          items: [
            'Triple-tier na seguridad ng Forbes Park Association',
            'Soundproof na blackened steel at low-iron glass walls',
            'Buong standby silent generator at smart home automation',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Ilalim na 6-car gallery garage na may EV charging bays',
            'Nakalaang guard house at driver lounge',
            '5 minuto patungong Makati CBD at Manila Polo Club',
          ],
        },
      ],
      rooms: {
        'tsubo-niwa': {
          name: 'Patyo at Living Gallery',
          materials: 'Architectural Concrete, Smoked Walnut at Bakal',
          hotspots: {
            'hs-garden': {
              label: 'Pribadong Panloob na Hardin',
              detail: 'Malilim na hardin ng pako na may granite water feature at natural na hangin.',
            },
            'hs-skylight': {
              label: 'Clerestory Lightwell',
              detail: 'Hilagang skylight na nagbibigay ng malambot na liwanag sa hagdanan.',
            },
          },
        },
        'forbes-reflecting-pavilion': {
          name: 'Pribadong Hardin at Reflecting Lanai',
          materials: 'Board-Formed Concrete at Batong Basalt',
          hotspots: {
            'hs-forbes-lanai': {
              label: 'Tahimik na Reflecting Pool sa Hardin',
              detail: 'Luntiang patyo sa loob ng North Forbes Park na may proteksyon sa ingay.',
            },
          },
        },
      },
    },
  },
  ilo: {
    'estate-elnido-cliffside': {
      title: 'Villa Amihan a Pagtaengan iti Teppang',
      description:
        'Naisaad iti ngato dagiti teppang ti Bacuit Bay idiay Palawan, pagtitiponen ti Villa Amihan ti bato a korales, acoustic glass, ken 22-metro a saltwater infinity pool.',
      highlights: [
        '22m a cantilevered infinity pool',
        'Pribado a sangladan iti Bacuit Bay',
        'Helipad ken pribado a pier ti barangay',
        'Natibker a bronze glass kontra bagio',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            '22m a napapudot a saltwater infinity pool',
            'Cold plunge iti teppang ken outdoor rain shower',
            'Pribado a pagidulinan ti gamit iti dive ken kayak',
          ],
        },
        {
          category: 'interior',
          items: [
            'Show kitchen ken naisina a dirty/service kitchen',
            'Smart lighting, acoustic audio ken climate control',
            'Primary suite a nakasango iti baybay nga adda dressing room',
          ],
        },
        {
          category: 'security',
          items: [
            '100% standby diesel generator ken solar microgrid',
            'Natibker a bronze glass walls kontra bagio',
            'Reverse-osmosis water filtration ken dakkel a tangke',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Pribado a helipad ken adalem a sangladan ti bangka',
            'Villa ti agbantay ken 3-lugan a garahe',
            'Direkta a pribado nga agdan nga agturong iti baybay',
          ],
        },
      ],
      rooms: {
        'pacific-terrace': {
          name: 'Bacuit Bay Infinity Terrace',
          materials: 'Napakinis a Marmol ti Romblon ken Nangisit a Bronse',
          hotspots: {
            'hs-pool': {
              label: 'Zero-Edge Saltwater Pool',
              detail: 'Infinity pool a naaramid iti basalt a nakalapsaw iti teppang ti Palawan.',
            },
            'hs-pavilion': {
              label: 'Malukatan a Salas a Sarming',
              detail: 'De-motor a 14-foot acoustic glass panels nga aglukat nga agturong iti baybay.',
            },
            'hs-upper': {
              label: 'Kangrunaan a Horizon Suite',
              detail: '270-degree a buya ti ilelennek ti init iti Sulu Sea nga addaan plunge deck.',
            },
          },
        },
        'great-salon': {
          name: 'Nangato a Sky Salon',
          materials: 'Napakinis a Travertine, Kayo ti Narra ken Bouclé',
          hotspots: {
            'hs-hearth': {
              label: 'Diding a Bato (Limestone Feature)',
              detail: '22-pie a tuloy-tuloy a natural a bato a sentro ti salas.',
            },
            'hs-chandelier': {
              label: 'Naidumduma a Silaw a Bronse',
              detail: 'Aramid-ima a brass suspension lighting nga addaan smart controls.',
            },
          },
        },
      },
    },
    'estate-bgc-penthouse': {
      title: 'Horizon Duplex idiay Bonifacio High Street',
      description:
        'Sakupenna ti dua a kangatoan a kadsaaran nga addaan pribado nga elevator idiay BGC, a mangited ti 360-degree a buya ti Manila Golf, Makati skyline, ken Laguna de Bay.',
      highlights: [
        '22 ft a nangato a kangrunaan a salas',
        'Pribado nga elevator foyer',
        '1,200-botelia a wine vault',
        '4 a reserbado a VIP parking',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Pribado a sky plunge terrace a nakasango iti Manila Golf',
            'Serrek iti 25m a napapudot a lap pool ti tore',
            'Pribado a wellness gym ken steam room suite',
          ],
        },
        {
          category: 'interior',
          items: [
            '1,200-botelia a wine vault nga adda climate control',
            'European Gaggenau show kitchen ken wet chef kitchen',
            'Naidumduma a library mezzanine ken pribado a sinehan',
          ],
        },
        {
          category: 'security',
          items: [
            'Adda susina a pribado a high-speed elevator foyer',
            '24/7 BGC diplomatic concierge ken CCTV monitoring',
            'Triple-pane UV acoustic glass ken full genset backup',
          ],
        },
        {
          category: 'grounds',
          items: [
            '4 a reserbado a VIP basement parking ken EV charger',
            'Naisina a service elevator ken kuarto ti katulongan',
            'Direkta a dalan iti paggatangan ti High Street South',
          ],
        },
      ],
      rooms: {
        'sky-salon': {
          name: 'Double-Height BGC Sky Salon',
          materials: 'Napakinis a Travertine, Belgian Linen ken Bronse',
          hotspots: {
            'hs-skyline': {
              label: 'Sarming a Sango ti Makati Skyline',
              detail: 'Triple-pane UV acoustic glazing a nakatannawag iti Metro Manila.',
            },
            'hs-mezzanine': {
              label: 'Nakalapsaw a Library Mezzanine',
              detail: 'Pribado a pagadalan iti ngato ti kangrunaan a paglinglingayan.',
            },
          },
        },
        'atrium-courtyard': {
          name: 'Pribado a Conservatory Gallery',
          materials: 'Nangisit a Landok ken Narra ti Pilipinas',
          hotspots: {
            'hs-stair': {
              label: 'Iskultural nga Agdan a Kayo',
              detail: 'Nakasuspinde a kayo a tukad nga addaan nalawag a low-iron glass.',
            },
          },
        },
      },
    },
    'estate-nuvali-limestone': {
      title: 'Ayala Westgrove Limestone Compound',
      description:
        'Adda iti kagudua nga ektaria a lote iti abagatan ti Metro Manila, pagkappiaen daytoy a balay ti limestone, kayo ti molave, ken tengnga a paraangan nga addaan danum.',
      highlights: [
        '4,800 sqm a pribado a corner lot',
        'Paraangan nga addaan reflecting pool',
        'Show kitchen ken kompleto a service wing',
        'Naisina a guest pavilion',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            '20m a nangisit a basalt lap ken reflecting pool',
            'Outdoor shower iti pool ken nalinong a massage lanai',
            'Naapres ken maanginan a pavilion iti hardin',
          ],
        },
        {
          category: 'interior',
          items: [
            'Bobida a kayo ti molave ken nangato a living hall',
            'Show kitchen nga adda naiserra a wet/dirty kitchen',
            'Kuarto iti umuna a kadsaaran para kadagiti bisita',
          ],
        },
        {
          category: 'security',
          items: [
            '40 kVA awtomatiko a naulimek a standby generator',
            'Pagurnongan ti tudo ken pressurized water filtration',
            '24/7 roving security iti Ayala Westgrove',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Nalawa a garahe para iti 8 a lugan nga adda EV charging',
            'Naisina a 2-kuarto a guest casita ken driver lounge',
            'Hardin dagiti daan nga akasia ken prutasan',
          ],
        },
      ],
      rooms: {
        'reflecting-courtyard': {
          name: 'Tengnga a Reflecting Courtyard',
          materials: 'Natural a Limestone ken Napamaga a Cedar',
          hotspots: {
            'hs-mirror-pool': {
              label: 'Architectural Reflecting Basin',
              detail: 'Nangisit a basalt pool a mangpalamiis iti paraangan.',
            },
            'hs-kitchen-wing': {
              label: 'Pavilion ti Kosina',
              detail: 'Indoor-outdoor chef kitchen nga aglukat iti limestone lanai.',
            },
          },
        },
        'nuvali-salon': {
          name: 'Nangato a Limestone Living Hall',
          materials: 'Napakinis a Limestone, Molave ken Natural Linen',
          hotspots: {
            'hs-nuvali-hearth': {
              label: 'Monolithic Hearth Core',
              detail: 'Nakitikit a bato a diding iti abay dagiti sarming ti hardin.',
            },
          },
        },
      },
    },
    'estate-baguio-chalet': {
      title: 'Camp John Hay Pine Ridge Chalet',
      description:
        'Adda iti 1,500 a metro a kangato iti tengnga dagiti pino ti Benguet, daytoy a balay iti bantay ket mangipaay iti nalamiis a klima ken nalawa a buya ti tanap.',
      highlights: [
        'Buya dagiti pino iti 1,500m a kangato',
        'Terasa a Cordillera slate ken cedar',
        'Pribado a sauna ken fireplace',
        'Solar + hybrid backup power system',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Finnish cedar dry sauna ken napapudot a jacuzzi deck',
            'Presko nga angin dagiti pino ken meditation deck',
            'Cordillera stone outdoor fire pit lounge',
          ],
        },
        {
          category: 'interior',
          items: [
            'Napapudot a datar a kayo ti oak ken Cordillera slate',
            'Dapugan (fireplace) a naaramid iti bato',
            'Napapudot a master bath nga adda soaking tub',
          ],
        },
        {
          category: 'security',
          items: [
            'Solar panels iti atep nga adda LiFePO4 battery bank',
            'Double-glazed a tawa kontra angep ken bagio',
            '24/7 gated security iti uneg ti Camp John Hay',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Garahe para iti 4 a lugan nga adda linong',
            'Hardin dagiti kayo a pino ti Benguet',
            'Naisina a kuarto ti agbantay ken drayber',
          ],
        },
      ],
      rooms: {
        'alpine-terrace': {
          name: 'Terasa a Slate ti Cordillera',
          materials: 'Charred Timber, Cordillera Slate ken Landok',
          hotspots: {
            'hs-corner-glass': {
              label: 'Frameless Corner Glass Suite',
              detail: 'Sarming a nakasango iti angep ti bigat kadagiti kayo a pino.',
            },
            'hs-firepit': {
              label: 'Cordillera Stone Fire Lounge',
              detail: 'Pagpapudotan iti ruar a nairanta para iti nalamiis a rabii ti Baguio.',
            },
          },
        },
        'baguio-hearth-room': {
          name: 'Galeria a Kayo ken Bato',
          materials: 'Pino ti Benguet, Smoked Oak ken Cordillera Slate',
          hotspots: {
            'hs-baguio-mantel': {
              label: 'Diding ti Dapugan iti Bantay',
              detail: 'Napudot a limestone hearth iti kangrunaan a salas.',
            },
          },
        },
      },
    },
    'estate-panglao-coastal': {
      title: 'Villa Boholana a Pagtaengan iti Aplaya',
      description:
        'Nakatannawag iti nalitnaw a baybay ti Visayas idiay Panglao Island, daytoy a coastal villa ket addaan hardwood pergola, tropikal a hardin, ken infinity pool iti igid ti teppang.',
      highlights: [
        'Direkta a pribado nga aplaya iti Bohol Sea',
        'Nalinong a tropical hardwood pergola',
        '15 a minuto manipud Panglao Airport',
        'Naisina a two-bedroom guest casita',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Mosaic infinity pool iti teppang a nakasango iti Bohol Sea',
            'Pribado a paginanaan iti puraw a darat ti baybay',
            'Coral-stone soaking tub ken outdoor rain shower',
          ],
        },
        {
          category: 'interior',
          items: [
            'Panganan iti sirok ti yakal pergola para iti 14 a bisita',
            'Diding a coral limestone nga adda naulimek nga aircon',
            'Naisina a two-bedroom ocean-view guest casita',
          ],
        },
        {
          category: 'security',
          items: [
            'Solar hot water system ken awtomatiko a 50 kVA generator',
            'Natibker a bronze hardware ken sarra kontra bagio',
            'Pribado a bakod nga adda smart CCTV monitoring',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Direkta a sangladan ti bangka ken paddleboard dock',
            'Naurnos a hardin ti bougainvillea ken niog',
            'Garahe para iti 4 a lugan, 15 min manipud Panglao Airport',
          ],
        },
      ],
      rooms: {
        'sea-pergola': {
          name: 'Pergola ken Pool iti Bohol Sea',
          materials: 'Coral Limestone ken Natangken a Yakal',
          hotspots: {
            'hs-sea-pool': {
              label: 'Visayan Infinity Pool',
              detail: 'Aramid-ima a mosaic pool a maitutop iti baybay ti Bohol.',
            },
            'hs-pergola': {
              label: 'Pergola iti Hardin ti Bougainvillea',
              detail: 'Naapres a linong a kayo para iti panagrabii bayat ti ilelennek ti init.',
            },
          },
        },
        'panglao-ocean-terrace': {
          name: 'Terasa iti Aplaya iti Ilelennek ti Init',
          materials: 'Natangken a Yakal, Coral Stone ken Bronse',
          hotspots: {
            'hs-panglao-deck': {
              label: 'Buyaan iti Baybay ti Bohol',
              detail: 'Nakalapsaw a limestone deck a nakasango iti Bohol Sea.',
            },
          },
        },
      },
    },
    'estate-forbes-courtyard': {
      title: 'Forbes Park Atrium a Pagtaengan',
      description:
        'Masarakan iti uneg ti kangrunaan a gated enclave ti Makati, pagtiponen daytoy a pagtaengan ti board-formed concrete, nangisit a landok, ken pribado a nalinong a paraangan.',
      highlights: [
        'Pribado a gated Forbes Park',
        'Malukatan a blackened steel walls',
        'Pribado a plunge spa ken paraangan',
        'Nangato nga art gallery nga addaan skylight',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Napapudot a basalt courtyard plunge pool ken hydro-spa',
            'Pribado a gym ken acoustic wellness studio',
            'Natalna a hardin ti kawayan ken pako iti uneg',
          ],
        },
        {
          category: 'interior',
          items: [
            'Atrium art gallery nga adda UV-filtered a lawag',
            'Chef kitchen ken naisina a catering ken dirty kitchen',
            'Pribado nga elevator para kadagiti tallo a kadsaaran',
          ],
        },
        {
          category: 'security',
          items: [
            'Triple-tier a seguridad ti Forbes Park Association',
            'Soundproof a blackened steel ken low-iron glass walls',
            'Silent standby generator ken smart home automation',
          ],
        },
        {
          category: 'grounds',
          items: [
            '6-car gallery garage iti sirok nga adda EV charging bays',
            'Naisina a guard house ken driver lounge',
            '5 a minuto mapan Makati CBD ken Manila Polo Club',
          ],
        },
      ],
      rooms: {
        'tsubo-niwa': {
          name: 'Paraangan ken Living Gallery',
          materials: 'Architectural Concrete, Smoked Walnut ken Landok',
          hotspots: {
            'hs-garden': {
              label: 'Pribado a Hardin iti Uneg',
              detail: 'Nalinong a hardin nga addaan granite water feature ken presko nga angin.',
            },
            'hs-skylight': {
              label: 'Clerestory Lightwell',
              detail: 'Skylight iti amianan a manglawag iti eskultural nga agdan.',
            },
          },
        },
        'forbes-reflecting-pavilion': {
          name: 'Pribado a Hardin ken Reflecting Lanai',
          materials: 'Board-Formed Concrete ken Basalt',
          hotspots: {
            'hs-forbes-lanai': {
              label: 'Natalna a Reflecting Pool iti Hardin',
              detail: 'Naulimek a paraangan iti uneg ti North Forbes Park.',
            },
          },
        },
      },
    },
  },
  vis: {
    'estate-elnido-cliffside': {
      title: 'Villa Amihan Santuwaryo sa Pangpang',
      description:
        'Nahimutang ibabaw sa mga pangpang sa Bacuit Bay sa Palawan, gihiusa sa Villa Amihan ang bato nga korales, acoustic glass nga bungbong, ug 22-metros nga saltwater infinity pool.',
      highlights: [
        '22m nga cantilevered infinity pool',
        'Pribadong agianan padulong Bacuit Bay',
        'Helipad ug pribadong pantalan',
        'Lig-on nga bronze glass batok bagyo',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            '22m nga gipainitang saltwater infinity pool',
            'Cold plunge sa pangpang ug panlabas nga rain shower',
            'Pribadong kuwarto alang sa gamit sa dive ug kayak',
          ],
        },
        {
          category: 'interior',
          items: [
            'Show kitchen ug lahi nga dirty/service kitchen',
            'Smart lighting, acoustic audio ug kontrol sa klima',
            'Primary suite nga nag-atubang sa dagat nga may dressing room',
          ],
        },
        {
          category: 'security',
          items: [
            '100% standby diesel generator ug solar microgrid',
            'Lig-on nga anodized bronze glass walls batok bagyo',
            'Reverse-osmosis water filtration ug dakong tangke',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Pribadong helipad ug lawom nga pantalan sa sakayan',
            'Villa sa tigbantay ug 3-sakyanang garahe',
            'Direktang pribadong hagdanan paingon sa hilit nga baybayon',
          ],
        },
      ],
      rooms: {
        'pacific-terrace': {
          name: 'Bacuit Bay Infinity Terrace',
          materials: 'Pinasinaw nga Marmol sa Romblon ug Itom nga Bronse',
          hotspots: {
            'hs-pool': {
              label: 'Zero-Edge Saltwater Pool',
              detail: 'Basalt infinity pool nga nagbitay og 18 ka tiil ibabaw sa pangpang sa Palawan.',
            },
            'hs-pavilion': {
              label: 'Maablihang Salas nga Salamin',
              detail: 'De-motor nga 14-foot acoustic glass panels nga moabli padulong sa dagat.',
            },
            'hs-upper': {
              label: 'Panguna nga Horizon Suite',
              detail: '270-degree nga talan-awon sa pagsalop sa adlaw sa Sulu Sea.',
            },
          },
        },
        'great-salon': {
          name: 'Taas nga Sky Salon',
          materials: 'Pinahamis nga Travertine, Kahoy nga Narra ug Bouclé',
          hotspots: {
            'hs-hearth': {
              label: 'Bato nga Bungbong (Feature Wall)',
              detail: '22-tiil nga natural nga limestone centerpiece sa tunga sa salas.',
            },
            'hs-chandelier': {
              label: 'Pasadyang Suga nga Bronse',
              detail: 'Gihimo sa kamot nga architectural brass lighting nga adunay smart scenes.',
            },
          },
        },
      },
    },
    'estate-bgc-penthouse': {
      title: 'Horizon Duplex sa Bonifacio High Street',
      description:
        'Nagsakop sa duha ka kinatas-ang andana nga adunay pribadong elevator sa BGC, nga naghatag og 360-degree nga talan-awon sa Manila Golf, Makati skyline, ug Laguna de Bay.',
      highlights: [
        '22 ft nga taas nga pangunang salas',
        'Pribadong elevator foyer nga may yawe',
        '1,200-botelya nga wine vault',
        '4 ka reserbadong VIP parking',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Pribadong sky plunge terrace nga nagtan-aw sa Manila Golf',
            'Access sa residente sa 25m gipainitang lap pool sa tore',
            'Pribadong wellness gym ug steam room suite',
          ],
        },
        {
          category: 'interior',
          items: [
            '1,200-botelya nga wine vault nga may kontroladong klima',
            'European Gaggenau show kitchen ug wet chef kitchen',
            'Pasadyang library mezzanine ug pribadong sinehan',
          ],
        },
        {
          category: 'security',
          items: [
            'Keycard-locked nga pribadong high-speed elevator foyer',
            '24/7 BGC diplomatic concierge ug CCTV sa palibot',
            'Triple-pane UV acoustic glass ug bug-os nga generator backup',
          ],
        },
        {
          category: 'grounds',
          items: [
            '4 ka reserbadong VIP basement parking ug EV charger',
            'Lahi nga service elevator ug kuwarto sa katabang',
            'Direktang agianan padulong High Street South',
          ],
        },
      ],
      rooms: {
        'sky-salon': {
          name: 'Double-Height BGC Sky Salon',
          materials: 'Travertine, Belgian Linen ug Bronse',
          hotspots: {
            'hs-skyline': {
              label: 'Bintana Atubang sa Makati Skyline',
              detail: 'Triple-pane UV acoustic glazing nga nagtan-aw sa Metro Manila ug Manila Bay.',
            },
            'hs-mezzanine': {
              label: 'Nagbitay nga Library Mezzanine',
              detail: 'Pribadong opisina ug library ibabaw sa pangunang salog.',
            },
          },
        },
        'atrium-courtyard': {
          name: 'Pribadong Conservatory Gallery',
          materials: 'Itom nga Puthao ug Pilipinong Narra',
          hotspots: {
            'hs-stair': {
              label: 'Iskultural nga Hagdanang Kahoy',
              detail: 'Naglutaw nga kahoy nga ang-ang nga adunay tin-aw nga low-iron glass.',
            },
          },
        },
      },
    },
    'estate-nuvali-limestone': {
      title: 'Ayala Westgrove Limestone Compound',
      description:
        'Nahimutang sa tunga sa ektaryang luna habagatan sa Metro Manila, kining malinawong balay naghiusa sa limestone, kahoy nga molave, ug sentrong patio nga may tubig.',
      highlights: [
        '4,800 sqm nga pribadong corner lot',
        'Sentrong patio nga may reflecting pool',
        'Show kitchen ug kumpletong service wing',
        'Lahi nga guest pavilion',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            '20m nga itom nga basalt lap ug reflecting courtyard pool',
            'Panlabas nga shower sa daplin sa pool ug massage lanai',
            'Hayahay ug mahangin nga pavilion sa tanaman',
          ],
        },
        {
          category: 'interior',
          items: [
            'Kisame nga kahoyng molave ug taas nga living hall',
            'Show kitchen nga adunay sirado nga wet/dirty kitchen',
            'Kuwarto sa silong para sa senior ug bisita',
          ],
        },
        {
          category: 'security',
          items: [
            '40 kVA awtomatiko ug hilom nga standby generator',
            'Tangke sa tubig-uwan ug pressurized water filtration',
            '24/7 roving security sa Ayala Westgrove',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Garahe alang sa 8 ka sakyanan nga may EV charging',
            'Lahi nga 2-kuwartong guest casita ug driver lounge',
            'Tanaman sa karaang akasya ug prutasan',
          ],
        },
      ],
      rooms: {
        'reflecting-courtyard': {
          name: 'Sentrong Reflecting Courtyard',
          materials: 'Natural nga Limestone ug Pinauga nga Cedar',
          hotspots: {
            'hs-mirror-pool': {
              label: 'Architectural Reflecting Basin',
              detail: 'Itom nga basalt pool nga nagpabugnaw sa hangin sa patio.',
            },
            'hs-kitchen-wing': {
              label: 'Pavilion sa Kusina',
              detail: 'Indoor-outdoor chef kitchen nga direkta sa limestone lanai.',
            },
          },
        },
        'nuvali-salon': {
          name: 'Taas nga Limestone Living Hall',
          materials: 'Limestone, Kahoy nga Molave ug Natural Linen',
          hotspots: {
            'hs-nuvali-hearth': {
              label: 'Monolithic Hearth Core',
              detail: 'Kinulit nga bato nga bungbong tupad sa salamin atubang sa tanaman.',
            },
          },
        },
      },
    },
    'estate-baguio-chalet': {
      title: 'Camp John Hay Pine Ridge Chalet',
      description:
        'Anaa sa 1,500 metros nga gihabogon taliwala sa kalasangan sa pino sa Benguet, kining balay sa bukid nagtanyag og bugnaw nga klima ug halapad nga talan-awon.',
      highlights: [
        'Talan-awon sa mga pino sa 1,500m gihabogon',
        'Terasa nga Cordillera slate ug cedar',
        'Pribadong sauna ug fireplace',
        'Solar + hybrid backup power system',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Finnish cedar dry sauna ug gipainitang jacuzzi deck',
            'Preskong hangin sa pino ug meditation deck',
            'Cordillera stone outdoor fire pit lounge',
          ],
        },
        {
          category: 'interior',
          items: [
            'Gipainitang salog nga oak ug Cordillera slate',
            'Tradisyonal nga dapog (fireplace) nga hinimo sa bato',
            'Gipainitang master bath nga may soaking tub',
          ],
        },
        {
          category: 'security',
          items: [
            'Solar panels sa atop nga may LiFePO4 battery bank',
            'Double-glazed nga bintana batok gabon ug bagyo',
            '24/7 gated security sulod sa Camp John Hay',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Garahe alang sa 4 ka sakyanan nga may atop',
            'Tanaman sa mga punong pino sa Benguet',
            'Lahi nga kuwarto sa tigbantay ug drayber',
          ],
        },
      ],
      rooms: {
        'alpine-terrace': {
          name: 'Terasa nga Slate sa Cordillera',
          materials: 'Charred Timber, Cordillera Slate ug Puthao',
          hotspots: {
            'hs-corner-glass': {
              label: 'Frameless Corner Glass Suite',
              detail: 'Acoustic glass nga nag-atubang sa gabon sa kabuntagon sa mga pino.',
            },
            'hs-firepit': {
              label: 'Cordillera Stone Fire Lounge',
              detail: 'Dapog sa gawas nga gidisenyo alang sa tugnaw nga gabii sa Baguio.',
            },
          },
        },
        'baguio-hearth-room': {
          name: 'Galeriya nga Kahoy ug Bato',
          materials: 'Pino sa Benguet, Smoked Oak ug Cordillera Slate',
          hotspots: {
            'hs-baguio-mantel': {
              label: 'Bungbong sa Dapog sa Bukid',
              detail: 'Limestone hearth nga nagpainit sa pangunang salas.',
            },
          },
        },
      },
    },
    'estate-panglao-coastal': {
      title: 'Villa Boholana Kabtangan sa Baybayon',
      description:
        'Nag-umbaw sa tin-aw nga dagat sa Visayas sa Panglao Island, kining coastal stone villa adunay hardwood pergolas, tropikal nga tanaman, ug infinity pool sa daplin sa pangpang.',
      highlights: [
        'Direktang pribadong baybayon sa Bohol Sea',
        'Landong nga tropical hardwood pergola',
        '15 minutos padulong Panglao Airport',
        'Lahi nga two-bedroom guest casita',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Mosaic infinity pool sa daplin sa pangpang atubang sa Bohol Sea',
            'Pribadong pahulayanan sa puting balas sa baybayon',
            'Panlabas nga coral-stone soaking tub ug rain shower',
          ],
        },
        {
          category: 'interior',
          items: [
            'Kan-anan ilawom sa yakal pergola para sa 14 ka bisita',
            'Bungbong nga coral limestone nga may hilom nga aircon',
            'Lahi nga two-bedroom ocean-view guest casita',
          ],
        },
        {
          category: 'security',
          items: [
            'Solar hot water system ug awtomatikong 50 kVA generator',
            'Lig-on nga bronze hardware ug panalipod batok bagyo',
            'Pribadong koral nga adunay smart CCTV monitoring',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Direktang pantalan sa sakayan ug paddleboard dock',
            'Hinlo nga tanaman sa bougainvillea ug lubi',
            'Garahe para sa 4 ka sakyanan, 15 min gikan Panglao Airport',
          ],
        },
      ],
      rooms: {
        'sea-pergola': {
          name: 'Pergola ug Pool sa Bohol Sea',
          materials: 'Coral Limestone ug Tigulang nga Yakal',
          hotspots: {
            'hs-sea-pool': {
              label: 'Visayan Infinity Pool',
              detail: 'Mosaic pool nga gipahiangay sa linya sa dagat sa Bohol.',
            },
            'hs-pergola': {
              label: 'Pergola sa Tanaman sa Bougainvillea',
              detail: 'Hayahay nga kahoy nga silungan alang sa panihapon sa pagsalop sa adlaw.',
            },
          },
        },
        'panglao-ocean-terrace': {
          name: 'Terasa sa Baybayon sa Pagsalop sa Adlaw',
          materials: 'Yakal, Coral Stone ug Bronse',
          hotspots: {
            'hs-panglao-deck': {
              label: 'Pangpang nga Tan-awanan sa Bohol Sea',
              detail: 'Limestone deck nga nag-atubang sa kasadpan sa Bohol Sea.',
            },
          },
        },
      },
    },
    'estate-forbes-courtyard': {
      title: 'Forbes Park Atrium nga Panimalay',
      description:
        'Sulod sa pinakapremyadong gated enclave sa Makati, gihiusa niining panimalay ang board-formed concrete, itom nga puthao, ug pribadong landong nga patio.',
      highlights: [
        'Eksklusibong gated Forbes Park',
        'Maablihang blackened steel walls',
        'Pribadong plunge spa ug patio',
        'Taas nga art gallery nga may skylight',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Gipainitang basalt courtyard plunge pool ug hydro-spa',
            'Pribadong gym ug acoustic wellness studio',
            'Malinawong sulod nga tanaman sa kawayan ug pako',
          ],
        },
        {
          category: 'interior',
          items: [
            'Atrium art gallery nga may UV-filtered nga suga',
            'Chef kitchen ug lahi nga catering ug dirty kitchen',
            'Pribadong elevator para sa tanang tulo ka andana',
          ],
        },
        {
          category: 'security',
          items: [
            'Triple-tier nga seguridad sa Forbes Park Association',
            'Soundproof nga blackened steel ug low-iron glass walls',
            'Silent standby generator ug smart home automation',
          ],
        },
        {
          category: 'grounds',
          items: [
            '6-car gallery garage sa ilawom nga may EV charging bays',
            'Lahi nga guard house ug driver lounge',
            '5 minutos padulong Makati CBD ug Manila Polo Club',
          ],
        },
      ],
      rooms: {
        'tsubo-niwa': {
          name: 'Patio ug Living Gallery',
          materials: 'Architectural Concrete, Smoked Walnut ug Puthao',
          hotspots: {
            'hs-garden': {
              label: 'Pribadong Sulod nga Tanaman',
              detail: 'Landong nga tanaman nga may granite water feature ug presko nga hangin.',
            },
            'hs-skylight': {
              label: 'Clerestory Lightwell',
              detail: 'Skylight sa amihanan nga nagdan-ag sa hagdanan.',
            },
          },
        },
        'forbes-reflecting-pavilion': {
          name: 'Pribadong Tanaman ug Reflecting Lanai',
          materials: 'Board-Formed Concrete ug Basalt',
          hotspots: {
            'hs-forbes-lanai': {
              label: 'Malinawong Reflecting Pool sa Tanaman',
              detail: 'Hilom nga patio sulod sa North Forbes Park.',
            },
          },
        },
      },
    },
  },
  min: {
    'estate-elnido-cliffside': {
      title: 'Villa Amihan Santuwaryo sa Pangpang',
      description:
        'Nakabutang sa ibabaw nu mga pangpang sa Bacuit Bay sa Palawan, ginasagol nu Villa Amihan su bato a korales, acoustic glass, endu 22-metro a saltwater infinity pool.',
      highlights: [
        '22m a cantilevered infinity pool',
        'Pribado a agianan sa Bacuit Bay',
        'Helipad endu pribado a pantalan',
        'Malig-on a bronze glass kontra bagyo',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            '22m a pinapudot a saltwater infinity pool',
            'Cold plunge sa pangpang endu outdoor rain shower',
            'Pribado a kuwarto para sa gamit sa dive endu kayak',
          ],
        },
        {
          category: 'interior',
          items: [
            'Show kitchen endu lahi a dirty/service kitchen',
            'Smart lighting, acoustic audio endu kontrol sa klima',
            'Primary suite a nakatutok sa dagat may dressing room',
          ],
        },
        {
          category: 'security',
          items: [
            '100% standby diesel generator endu solar microgrid',
            'Malig-on a anodized bronze glass walls kontra bagyo',
            'Reverse-osmosis water filtration endu dakong tangke',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Pribado a helipad endu lawom a pantalan nu sakayan',
            'Villa nu tigbantay endu 3-sakyanang garahe',
            'Direkta a pribado a hagdanan padulong sa baybayon',
          ],
        },
      ],
      rooms: {
        'pacific-terrace': {
          name: 'Bacuit Bay Infinity Terrace',
          materials: 'Pinakinis a Marmol nu Romblon endu Maitom a Bronse',
          hotspots: {
            'hs-pool': {
              label: 'Zero-Edge Saltwater Pool',
              detail: 'Basalt infinity pool a nakabitay 18 ka piye sa ibabaw nu pangpang sa Palawan.',
            },
            'hs-pavilion': {
              label: 'Malukatan a Salas a Salamin',
              detail: 'De-motor a 14-foot acoustic glass panels a bumukas padulong sa dagat.',
            },
            'hs-upper': {
              label: 'Pangunang Horizon Suite',
              detail: '270-degree a tan-awon sa paglubog nu adlaw sa Sulu Sea.',
            },
          },
        },
        'great-salon': {
          name: 'Mataas a Sky Salon',
          materials: 'Travertine, Kahoy a Narra endu Bouclé',
          hotspots: {
            'hs-hearth': {
              label: 'Bato a Pader (Feature Wall)',
              detail: '22-piye a natural limestone centerpiece sa tunga nu salas.',
            },
            'hs-chandelier': {
              label: 'Pasadyang Suga a Bronse',
              detail: 'Gawang-kamot a brass suspension lighting a adun smart controls.',
            },
          },
        },
      },
    },
    'estate-bgc-penthouse': {
      title: 'Horizon Duplex sa Bonifacio High Street',
      description:
        'Sakop su duha ka pinakamataas a andana a adun pribado a elevator sa BGC, may 360-degree a tan-awon sa Manila Golf, Makati skyline, taman sa Laguna de Bay.',
      highlights: [
        '22 ft a mataas a pangunang salas',
        'Pribado a elevator foyer',
        '1,200-botelya a wine vault',
        '4 a reserbado a VIP parking',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Pribado a sky plunge terrace a nakatan-aw sa Manila Golf',
            'Access sa residente sa 25m pinapudot a lap pool nu tore',
            'Pribado a wellness gym endu steam room suite',
          ],
        },
        {
          category: 'interior',
          items: [
            '1,200-botelya a wine vault a adun climate control',
            'European Gaggenau show kitchen endu wet chef kitchen',
            'Pasadyang library mezzanine endu pribado a sinehan',
          ],
        },
        {
          category: 'security',
          items: [
            'Keycard-locked a pribado a high-speed elevator foyer',
            '24/7 BGC diplomatic concierge endu CCTV monitoring',
            'Triple-pane UV acoustic glass endu full generator backup',
          ],
        },
        {
          category: 'grounds',
          items: [
            '4 a reserbado a VIP basement parking endu EV charger',
            'Hiwalay a service elevator endu kuwarto nu katabang',
            'Direkta a agianan padulong High Street South',
          ],
        },
      ],
      rooms: {
        'sky-salon': {
          name: 'Double-Height BGC Sky Salon',
          materials: 'Travertine, Belgian Linen endu Bronse',
          hotspots: {
            'hs-skyline': {
              label: 'Bintana Atubang sa Makati Skyline',
              detail: 'Triple-pane UV acoustic glazing a nakatan-aw sa Metro Manila.',
            },
            'hs-mezzanine': {
              label: 'Nakausli a Library Mezzanine',
              detail: 'Pribado a silid-aralan sa ibabaw nu pangunang salog.',
            },
          },
        },
        'atrium-courtyard': {
          name: 'Pribado a Conservatory Gallery',
          materials: 'Maitom a Bakal endu Pilipinong Narra',
          hotspots: {
            'hs-stair': {
              label: 'Iskultural a Hagdanang Kahoy',
              detail: 'Nakabiting kahoy a baitang a adun malinaw a low-iron glass.',
            },
          },
        },
      },
    },
    'estate-nuvali-limestone': {
      title: 'Ayala Westgrove Limestone Compound',
      description:
        'Nakabutang sa tunga nu ektaryang lote sa habagatan nu Metro Manila, ginasagol nu tahimik a walay ini su limestone, kahoy a molave, endu patyo a may tubig.',
      highlights: [
        '4,800 sqm a pribado a corner lot',
        'Sentro a patyo a may reflecting pool',
        'Show kitchen endu kumpleto a service wing',
        'Hiwalay a guest pavilion',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            '20m a maitom a basalt lap endu reflecting courtyard pool',
            'Outdoor shower sa kilid nu pool endu massage lanai',
            'Presko endu mahangin a pavilion sa hardin',
          ],
        },
        {
          category: 'interior',
          items: [
            'Kisame a kahoy molave endu mataas a living hall',
            'Show kitchen a may sirado a wet/dirty kitchen',
            'Kuwarto sa silong para sa senior endu bisita',
          ],
        },
        {
          category: 'security',
          items: [
            '40 kVA awtomatiko endu tahimik a standby generator',
            'Tangke nu tubig-uwan endu pressurized water filtration',
            '24/7 roving security sa Ayala Westgrove',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Garahe para sa 8 ka sakyanan may EV charging',
            'Hiwalay a 2-kuwartong guest casita endu driver lounge',
            'Hardin nu daang akasya endu prutasan',
          ],
        },
      ],
      rooms: {
        'reflecting-courtyard': {
          name: 'Sentro a Reflecting Courtyard',
          materials: 'Natural a Limestone endu Cedar',
          hotspots: {
            'hs-mirror-pool': {
              label: 'Architectural Reflecting Basin',
              detail: 'Maitom a basalt pool a nagpabugnaw sa hangin sa patyo.',
            },
            'hs-kitchen-wing': {
              label: 'Pavilion nu Kusina',
              detail: 'Indoor-outdoor chef kitchen a direkta sa limestone lanai.',
            },
          },
        },
        'nuvali-salon': {
          name: 'Mataas a Limestone Living Hall',
          materials: 'Limestone, Kahoy a Molave endu Natural Linen',
          hotspots: {
            'hs-nuvali-hearth': {
              label: 'Monolithic Hearth Core',
              detail: 'Inukit a bato a pader sa kilid nu salamin atubang sa hardin.',
            },
          },
        },
      },
    },
    'estate-baguio-chalet': {
      title: 'Camp John Hay Pine Ridge Chalet',
      description:
        'Adun 1,500 metros a kataas sa tunga nu lasang nu pino sa Benguet, su walay sa bukid ini ay nagahatag nu mabugnaw a klima endu malapad a tan-awon.',
      highlights: [
        'Tan-awon nu pino sa 1,500m kataas',
        'Terasa a Cordillera slate endu cedar',
        'Pribado a sauna endu fireplace',
        'Solar + hybrid backup power system',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Finnish cedar dry sauna endu pinapudot a jacuzzi deck',
            'Presko a hangin nu pino endu meditation deck',
            'Cordillera stone outdoor fire pit lounge',
          ],
        },
        {
          category: 'interior',
          items: [
            'Pinapudot a salog a oak endu Cordillera slate',
            'Dapugan (fireplace) a hinimo sa bato',
            'Pinapudot a master bath may soaking tub',
          ],
        },
        {
          category: 'security',
          items: [
            'Solar panels sa atop may LiFePO4 battery bank',
            'Double-glazed a bintana kontra gabon endu bagyo',
            '24/7 gated security sa sulod nu Camp John Hay',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Garahe para sa 4 ka sakyanan may silungan',
            'Hardin nu mga punong pino sa Benguet',
            'Hiwalay a kuwarto nu tigbantay endu drayber',
          ],
        },
      ],
      rooms: {
        'alpine-terrace': {
          name: 'Terasa a Slate nu Cordillera',
          materials: 'Charred Timber, Cordillera Slate endu Bakal',
          hotspots: {
            'hs-corner-glass': {
              label: 'Frameless Corner Glass Suite',
              detail: 'Acoustic glass a nakatutok sa gabon nu aga sa mga pino.',
            },
            'hs-firepit': {
              label: 'Cordillera Stone Fire Lounge',
              detail: 'Panlabas a dapugan para sa mabugnaw a gabii sa Baguio.',
            },
          },
        },
        'baguio-hearth-room': {
          name: 'Galeriya a Kahoy endu Bato',
          materials: 'Pino nu Benguet, Smoked Oak endu Cordillera Slate',
          hotspots: {
            'hs-baguio-mantel': {
              label: 'Pader nu Dapugan sa Bukid',
              detail: 'Limestone hearth a nagapainit sa pangunang salas.',
            },
          },
        },
      },
    },
    'estate-panglao-coastal': {
      title: 'Villa Boholana Kabtangan sa Baybayon',
      description:
        'Nakatutok sa malinaw a dagat nu Visayas sa Panglao Island, su coastal villa ini ay adun hardwood pergolas, tropikal a hardin, endu infinity pool sa pangpang.',
      highlights: [
        'Direkta a pribado a baybayon sa Bohol Sea',
        'Malilim a tropical hardwood pergola',
        '15 minutos padulong Panglao Airport',
        'Hiwalay a two-bedroom guest casita',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Mosaic infinity pool sa pangpang atubang sa Bohol Sea',
            'Pribado a pahulayanan sa puting balas nu baybayon',
            'Outdoor coral-stone soaking tub endu rain shower',
          ],
        },
        {
          category: 'interior',
          items: [
            'Kan-anan ilawom sa yakal pergola para sa 14 ka bisita',
            'Bungbong a coral limestone may tahimik a aircon',
            'Hiwalay a two-bedroom ocean-view guest casita',
          ],
        },
        {
          category: 'security',
          items: [
            'Solar hot water system endu awtomatiko a 50 kVA generator',
            'Malig-on a bronze hardware endu panalipod kontra bagyo',
            'Pribado a koral may smart CCTV monitoring',
          ],
        },
        {
          category: 'grounds',
          items: [
            'Direkta a pantalan nu sakayan endu paddleboard dock',
            'Alagang hardin nu bougainvillea endu lubi',
            'Garahe para sa 4 ka sakyanan, 15 min gikan Panglao Airport',
          ],
        },
      ],
      rooms: {
        'sea-pergola': {
          name: 'Pergola endu Pool sa Bohol Sea',
          materials: 'Coral Limestone endu Kahoy a Yakal',
          hotspots: {
            'hs-sea-pool': {
              label: 'Visayan Infinity Pool',
              detail: 'Mosaic pool a nakatutok sa dagat nu Bohol.',
            },
            'hs-pergola': {
              label: 'Pergola sa Hardin nu Bougainvillea',
              detail: 'Presko a silungan para sa panihapon sa paglubog nu adlaw.',
            },
          },
        },
        'panglao-ocean-terrace': {
          name: 'Terasa sa Baybayon sa Paglubog nu Adlaw',
          materials: 'Yakal, Coral Stone endu Bronse',
          hotspots: {
            'hs-panglao-deck': {
              label: 'Tan-awanan sa Dagat nu Bohol',
              detail: 'Limestone deck a nakatutok sa kasadpan nu Bohol Sea.',
            },
          },
        },
      },
    },
    'estate-forbes-courtyard': {
      title: 'Forbes Park Atrium a Walay',
      description:
        'Sa sulod nu pinakapremyado a gated enclave sa Makati, ginasagol nu walay ini su board-formed concrete, itom a bakal, endu pribado a luntiang patyo.',
      highlights: [
        'Eksklusibo a gated Forbes Park',
        'Malukatan a blackened steel walls',
        'Pribado a plunge spa endu patyo',
        'Mataas a art gallery a may skylight',
      ],
      amenities: [
        {
          category: 'wellness',
          items: [
            'Pinapudot a basalt courtyard plunge pool endu hydro-spa',
            'Pribado a gym endu acoustic wellness studio',
            'Tahimik a sulod a hardin nu kawayan endu pako',
          ],
        },
        {
          category: 'interior',
          items: [
            'Atrium art gallery may UV-filtered a sahaya',
            'Chef kitchen endu lahi a catering endu dirty kitchen',
            'Pribado a elevator para sa langon a tulo ka andana',
          ],
        },
        {
          category: 'security',
          items: [
            'Triple-tier a seguridad nu Forbes Park Association',
            'Soundproof a blackened steel endu low-iron glass walls',
            'Silent standby generator endu smart home automation',
          ],
        },
        {
          category: 'grounds',
          items: [
            '6-car gallery garage sa ilawom may EV charging bays',
            'Hiwalay a guard house endu driver lounge',
            '5 minutos padulong Makati CBD endu Manila Polo Club',
          ],
        },
      ],
      rooms: {
        'tsubo-niwa': {
          name: 'Patyo endu Living Gallery',
          materials: 'Architectural Concrete, Smoked Walnut endu Bakal',
          hotspots: {
            'hs-garden': {
              label: 'Pribado a Sulod a Hardin',
              detail: 'Malilim a hardin a may granite water feature endu presko a hangin.',
            },
            'hs-skylight': {
              label: 'Clerestory Lightwell',
              detail: 'Skylight sa amihanan a nagahatag nu sahaya sa hagdanan.',
            },
          },
        },
        'forbes-reflecting-pavilion': {
          name: 'Pribado a Hardin endu Reflecting Lanai',
          materials: 'Board-Formed Concrete endu Basalt',
          hotspots: {
            'hs-forbes-lanai': {
              label: 'Malinawon a Reflecting Pool sa Hardin',
              detail: 'Tahimik a patio sa sulod nu North Forbes Park.',
            },
          },
        },
      },
    },
  },
};

const DEFAULT_AMENITIES_BY_LOCALE: Record<Locale, Record<PropertyType, AmenityGroup[]>> = {
  en: {
    villa: [
      { category: 'wellness', items: ['Private swimming pool & sun deck', 'Outdoor rain shower & lounge lanai'] },
      { category: 'interior', items: ['Show kitchen & service kitchen', 'Split-type inverter climate control'] },
      { category: 'security', items: ['24/7 gated security & CCTV', 'Standby power generator'] },
      { category: 'grounds', items: ['Covered multi-car garage', 'Landscaped tropical gardens'] },
    ],
    penthouse: [
      { category: 'wellness', items: ['Resident access to heated lap pool', 'Private fitness & steam room'] },
      { category: 'interior', items: ['Private keyed elevator foyer', 'Acoustic UV curtain wall glazing'] },
      { category: 'security', items: ['24/7 concierge & biometric access', '100% full tower backup power'] },
      { category: 'grounds', items: ['Reserved basement VIP parking bays', 'Direct private sky-lobby entrance'] },
    ],
    chalet: [
      { category: 'wellness', items: ['Cedar sauna & mountain view deck', 'Outdoor stone fire pit terrace'] },
      { category: 'interior', items: ['Wood-burning stone hearth', 'Insulated hardwood & slate floors'] },
      { category: 'security', items: ['Solar hybrid battery backup', 'Gated 24/7 estate patrol'] },
      { category: 'grounds', items: ['Covered driveway portico', 'Landscaped pine garden grounds'] },
    ],
    townhouse: [
      { category: 'wellness', items: ['Private courtyard plunge spa', 'Shaded garden lounge veranda'] },
      { category: 'interior', items: ['Residential multi-level elevator', 'Chef kitchen & dirty kitchen wing'] },
      { category: 'security', items: ['Gated enclave CCTV perimeter', 'Automatic standby generator'] },
      { category: 'grounds', items: ['Covered multi-car EV garage', 'Driver & staff service quarters'] },
    ],
    estate: [
      { category: 'wellness', items: ['Private lap pool & garden pavilion', 'Outdoor dining lanai & spa terrace'] },
      { category: 'interior', items: ['Double-height formal living hall', 'Show & wet catering kitchens'] },
      { category: 'security', items: ['24/7 village security & guardhouse', 'Standby generator & water cistern'] },
      { category: 'grounds', items: ['Detached guest casita', 'Landscaped motor court & staff wing'] },
    ],
  },
  tl: {
    villa: [
      { category: 'wellness', items: ['Pribadong swimming pool at sun deck', 'Panlabas na rain shower at lanai'] },
      { category: 'interior', items: ['Show kitchen at dirty service kitchen', 'Inverter aircon sa buong bahay'] },
      { category: 'security', items: ['24/7 gated security at CCTV', 'Backup power generator'] },
      { category: 'grounds', items: ['Malaking garahe na may bubong', 'Inayos na tropikal na hardin'] },
    ],
    penthouse: [
      { category: 'wellness', items: ['Access sa pinainitang lap pool', 'Pribadong gym at steam room'] },
      { category: 'interior', items: ['Pribadong elevator foyer', 'Acoustic UV glass windows'] },
      { category: 'security', items: ['24/7 concierge at keycard access', '100% backup power ng gusali'] },
      { category: 'grounds', items: ['Nakalaang VIP basement parking', 'Direktang pribadong lobby'] },
    ],
    chalet: [
      { category: 'wellness', items: ['Cedar sauna at tanawan sa bundok', 'Panlabas na dapugan at terasa'] },
      { category: 'interior', items: ['Batong fireplace sa salas', 'Matibay na kahoy at slate na sahig'] },
      { category: 'security', items: ['Solar hybrid battery backup', '24/7 seguridad sa komunidad'] },
      { category: 'grounds', items: ['Garaheng may silungan', 'Hardin ng mga punong pino'] },
    ],
    townhouse: [
      { category: 'wellness', items: ['Pribadong courtyard plunge spa', 'Malilim na patyo at beranda'] },
      { category: 'interior', items: ['Pribadong elevator sa bahay', 'Show kitchen at dirty kitchen'] },
      { category: 'security', items: ['Eksklusibong gated security at CCTV', 'Awtomatikong standby generator'] },
      { category: 'grounds', items: ['Garaheng may EV charger', 'Silid ng drayber at kasambahay'] },
    ],
    estate: [
      { category: 'wellness', items: ['Pribadong lap pool at pavilion', 'Panlabas na kainan at spa terasa'] },
      { category: 'interior', items: ['Mataas na pangunahing salas', 'Show kitchen at catering kitchen'] },
      { category: 'security', items: ['24/7 seguridad ng subdibisyon', 'Standby generator at tangke ng tubig'] },
      { category: 'grounds', items: ['Hiwalay na guest casita', 'Malawak na hardin at motor court'] },
    ],
  },
  ilo: {
    villa: [
      { category: 'wellness', items: ['Pribado a swimming pool ken sun deck', 'Outdoor rain shower ken lanai'] },
      { category: 'interior', items: ['Show kitchen ken service kitchen', 'Inverter aircon iti intero a balay'] },
      { category: 'security', items: ['24/7 gated security ken CCTV', 'Backup power generator'] },
      { category: 'grounds', items: ['Nalinong a garahe ti lugan', 'Tropikal a hardin'] },
    ],
    penthouse: [
      { category: 'wellness', items: ['Serrek iti napapudot a lap pool', 'Pribado a gym ken steam room'] },
      { category: 'interior', items: ['Pribado nga elevator foyer', 'Acoustic UV glass windows'] },
      { category: 'security', items: ['24/7 concierge ken keycard access', '100% backup power ti pasdek'] },
      { category: 'grounds', items: ['Reserbadong VIP basement parking', 'Direkta a pribado a lobby'] },
    ],
    chalet: [
      { category: 'wellness', items: ['Cedar sauna ken buya ti bantay', 'Dapugan ken terasa iti ruar'] },
      { category: 'interior', items: ['Bato a fireplace iti salas', 'Kayo ken slate a datar'] },
      { category: 'security', items: ['Solar hybrid battery backup', '24/7 seguridad ti komunidad'] },
      { category: 'grounds', items: ['Garahe nga adda linongna', 'Hardin dagiti kayo a pino'] },
    ],
    townhouse: [
      { category: 'wellness', items: ['Pribado a courtyard plunge spa', 'Nalinong a paraangan ken beranda'] },
      { category: 'interior', items: ['Pribado nga elevator iti uneg', 'Show kitchen ken dirty kitchen'] },
      { category: 'security', items: ['Gated security ken CCTV', 'Awtomatiko a standby generator'] },
      { category: 'grounds', items: ['Garahe nga adda EV charger', 'Kuarto ti drayber ken katulongan'] },
    ],
    estate: [
      { category: 'wellness', items: ['Pribado a lap pool ken pavilion', 'Panganan iti ruar ken spa terasa'] },
      { category: 'interior', items: ['Nangato a kangrunaan a salas', 'Show kitchen ken catering kitchen'] },
      { category: 'security', items: ['24/7 seguridad ti subdibision', 'Standby generator ken tangke ti danum'] },
      { category: 'grounds', items: ['Naisina a guest casita', 'Nalawa a hardin ken motor court'] },
    ],
  },
  vis: {
    villa: [
      { category: 'wellness', items: ['Pribadong swimming pool ug sun deck', 'Panlabas nga rain shower ug lanai'] },
      { category: 'interior', items: ['Show kitchen ug service kitchen', 'Inverter aircon sa tibuok balay'] },
      { category: 'security', items: ['24/7 gated security ug CCTV', 'Backup power generator'] },
      { category: 'grounds', items: ['Garahe nga may atop', 'Tropikal nga tanaman'] },
    ],
    penthouse: [
      { category: 'wellness', items: ['Access sa gipainitang lap pool', 'Pribadong gym ug steam room'] },
      { category: 'interior', items: ['Pribadong elevator foyer', 'Acoustic UV glass windows'] },
      { category: 'security', items: ['24/7 concierge ug keycard access', '100% backup power sa building'] },
      { category: 'grounds', items: ['Reserbadong VIP basement parking', 'Direktang pribadong lobby'] },
    ],
    chalet: [
      { category: 'wellness', items: ['Cedar sauna ug talan-awon sa bukid', 'Dapog ug terasa sa gawas'] },
      { category: 'interior', items: ['Bato nga fireplace sa salas', 'Kahoy ug slate nga salog'] },
      { category: 'security', items: ['Solar hybrid battery backup', '24/7 seguridad sa komunidad'] },
      { category: 'grounds', items: ['Garahe nga may silong', 'Tanaman sa mga punong pino'] },
    ],
    townhouse: [
      { category: 'wellness', items: ['Pribadong courtyard plunge spa', 'Landong nga patio ug beranda'] },
      { category: 'interior', items: ['Pribadong elevator sa balay', 'Show kitchen ug dirty kitchen'] },
      { category: 'security', items: ['Gated security ug CCTV', 'Awtomatikong standby generator'] },
      { category: 'grounds', items: ['Garahe nga may EV charger', 'Kuwarto sa drayber ug katabang'] },
    ],
    estate: [
      { category: 'wellness', items: ['Pribadong lap pool ug pavilion', 'Kan-anan sa gawas ug spa terasa'] },
      { category: 'interior', items: ['Taas nga pangunang salas', 'Show kitchen ug catering kitchen'] },
      { category: 'security', items: ['24/7 seguridad sa subdibisyon', 'Standby generator ug tangke sa tubig'] },
      { category: 'grounds', items: ['Lahi nga guest casita', 'Halapad nga tanaman ug motor court'] },
    ],
  },
  min: {
    villa: [
      { category: 'wellness', items: ['Pribado a swimming pool endu sun deck', 'Outdoor rain shower endu lanai'] },
      { category: 'interior', items: ['Show kitchen endu service kitchen', 'Inverter aircon sa tibuok walay'] },
      { category: 'security', items: ['24/7 gated security endu CCTV', 'Backup power generator'] },
      { category: 'grounds', items: ['Garahe a may silungan', 'Tropikal a hardin'] },
    ],
    penthouse: [
      { category: 'wellness', items: ['Access sa pinapudot a lap pool', 'Pribado a gym endu steam room'] },
      { category: 'interior', items: ['Pribado a elevator foyer', 'Acoustic UV glass windows'] },
      { category: 'security', items: ['24/7 concierge endu keycard access', '100% backup power nu building'] },
      { category: 'grounds', items: ['Reserbado a VIP basement parking', 'Direkta a pribado a lobby'] },
    ],
    chalet: [
      { category: 'wellness', items: ['Cedar sauna endu tan-awon sa bukid', 'Dapugan endu terasa sa gawas'] },
      { category: 'interior', items: ['Bato a fireplace sa salas', 'Kahoy endu slate a salog'] },
      { category: 'security', items: ['Solar hybrid battery backup', '24/7 seguridad nu komunidad'] },
      { category: 'grounds', items: ['Garahe a may silungan', 'Hardin nu mga punong pino'] },
    ],
    townhouse: [
      { category: 'wellness', items: ['Pribado a courtyard plunge spa', 'Malilim a patyo endu beranda'] },
      { category: 'interior', items: ['Pribado a elevator sa walay', 'Show kitchen endu dirty kitchen'] },
      { category: 'security', items: ['Gated security endu CCTV', 'Awtomatiko a standby generator'] },
      { category: 'grounds', items: ['Garahe may EV charger', 'Kuwarto nu drayber endu katabang'] },
    ],
    estate: [
      { category: 'wellness', items: ['Pribado a lap pool endu pavilion', 'Kan-anan sa gawas endu spa terasa'] },
      { category: 'interior', items: ['Mataas a pangunang salas', 'Show kitchen endu catering kitchen'] },
      { category: 'security', items: ['24/7 seguridad nu subdibisyon', 'Standby generator endu tangke nu tubig'] },
      { category: 'grounds', items: ['Hiwalay a guest casita', 'Malapad a hardin endu motor court'] },
    ],
  },
};

export function getLocalizedProperty(property: PropertyListing, locale: Locale): PropertyListing {
  const defaultAmenities =
    DEFAULT_AMENITIES_BY_LOCALE[locale]?.[property.propertyType] ??
    DEFAULT_AMENITIES_BY_LOCALE.en[property.propertyType];

  if (locale === 'en') {
    return property.amenities?.length ? property : { ...property, amenities: defaultAmenities };
  }

  const localized = PROPERTY_TRANSLATIONS[locale]?.[property.id];
  if (!localized) {
    return {
      ...property,
      amenities: defaultAmenities,
    };
  }

  return {
    ...property,
    title: localized.title,
    description: localized.description,
    highlights: localized.highlights,
    amenities: localized.amenities ?? defaultAmenities,
    tourRooms: property.tourRooms?.map((room) => {
      const roomCopy = localized.rooms?.[room.id];
      if (!roomCopy) return room;
      return {
        ...room,
        name: roomCopy.name,
        materials: roomCopy.materials,
        hotspots: room.hotspots.map((hs) => {
          const hsCopy = roomCopy.hotspots[hs.id];
          return hsCopy ? { ...hs, label: hsCopy.label, detail: hsCopy.detail } : hs;
        }),
      };
    }),
  };
}
