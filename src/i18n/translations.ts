import type { Locale } from '../types/realestate';

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  tl: 'Tagalog',
  ilo: 'Iloko',
  vis: 'Visaya',
  min: 'Mindanao',
};

export interface TranslationBundle {
  common: {
    light: string;
    dark: string;
    lightMode: string;
    darkMode: string;
    close: string;
    cancel: string;
    tour: string;
    remove: string;
    advisor: string;
    role: string;
    upTo: string;
  };
  nav: {
    explore: string;
    virtualTours: string;
    mapView: string;
    portal: string;
    signIn: string;
    signOut: string;
  };
  portfolio: {
    eyebrow: string;
    heading: string;
    emptyMatch: string;
    returnToPortfolio: string;
    browsePortfolio: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    launchTour: string;
    messageAgent: string;
    scheduleViewing: string;
    previous: string;
    next: string;
    offeringValuation: string;
  };
  search: {
    locationPlaceholder: string;
    allTypes: string;
    villa: string;
    penthouse: string;
    chalet: string;
    townhouse: string;
    estate: string;
    maxPrice: string;
    anyPrice: string;
    minBeds: string;
    anyBeds: string;
    virtualTourOnly: string;
    sortBy: string;
    sortFeatured: string;
    sortPriceDesc: string;
    sortPriceAsc: string;
    sortSqftDesc: string;
    resultsCount: string;
    resetFilters: string;
  };
  cards: {
    beds: string;
    baths: string;
    sqft: string;
    virtualTour: string;
    messageAgent: string;
    scheduleTour: string;
    saveEstate: string;
    saved: string;
    locateOnMap: string;
    viewDetails: string;
    inspectPhotos: string;
    statusActive: string;
    statusPending: string;
    statusSold: string;
    amenitiesCount: string;
  };
  details: {
    overview: string;
    galleryTitle: string;
    highlightsTitle: string;
    amenitiesTitle: string;
    amenityCategories: {
      wellness: string;
      interior: string;
      security: string;
      grounds: string;
    };
    specsTitle: string;
    propertyType: string;
    floorArea: string;
    coordinates: string;
    photoLabel: string;
    of: string;
    hotspotDetails: string;
    tapHotspotHint: string;
    openTour: string;
    viewOnMap: string;
    advisoryTitle: string;
    privateConcierge: string;
    sqmLabel: string;
  };
  map: {
    eyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    viewDetails: string;
    centerOnList: string;
    missingKeyNotice: string;
    unavailableTitle: string;
    unavailableDesc: string;
  };
  tour: {
    modalTitle: string;
    panHint: string;
    roomsLabel: string;
    materialsLabel: string;
    dimensionsLabel: string;
    closeTour: string;
    magnify: string;
    panLeft: string;
    panRight: string;
  };
  schedule: {
    concierge: string;
    inPerson: string;
    liveVirtual: string;
    preferredDate: string;
    notesLabel: string;
    notesPlaceholder: string;
    confirming: string;
    confirmRequest: string;
    signInConfirm: string;
    defaultRequestMessage: string;
  };
  chat: {
    noThreadsTitle: string;
    noThreadsDesc: string;
    inputPlaceholder: string;
    send: string;
    advisorPrefix: string;
  };
  notifications: {
    desktopActive: string;
    inAppActive: string;
    emptyState: string;
  };
  analytics: {
    managedValue: string;
    activeResidencesSuffix: string;
    liveLeads: string;
    realtimeInquiries: string;
    conversionRate: string;
    inquiriesToTours: string;
    activeDialogues: string;
    chatChannels: string;
    trendSubtitle: string;
    pipelineSubtitle: string;
    inquiriesLabel: string;
    scheduledToursLabel: string;
    leadsLabel: string;
    stageNew: string;
    stageContacted: string;
    stageScheduled: string;
    stageClosed: string;
  };
  dashboard: {
    workspaceAccount: string;
    clientTab: string;
    agentTab: string;
    adminTab: string;
    chatTab: string;
    notificationsTitle: string;
    markAllRead: string;
    enableBrowserPush: string;
    savedEstates: string;
    noSavedText: string;
    myInquiries: string;
    noInquiriesText: string;
    noLeadsText: string;
    agentListings: string;
    leadPipeline: string;
    createListing: string;
    analyticsTitle: string;
    adminSubtitle: string;
    conversionTrend: string;
    pipelineByStage: string;
    userRolesTitle: string;
    syncPortfolio: string;
    colResidence: string;
    colMode: string;
    colDate: string;
    colStatus: string;
    colClient: string;
    colStage: string;
    colLocation: string;
    colPrice: string;
    colActions: string;
    colMember: string;
    colEmail: string;
    colLocale: string;
    colRole: string;
    publishFormTitle: string;
    phTitle: string;
    phCity: string;
    phCountry: string;
    phPrice: string;
    phSqft: string;
    phBedrooms: string;
    phBathrooms: string;
    phLat: string;
    phLng: string;
    phDescription: string;
    publishing: string;
    publishButton: string;
    roleClient: string;
    roleAgent: string;
    roleAdmin: string;
    photoLimestone: string;
    photoCliffside: string;
    photoPenthouse: string;
    photoAlpine: string;
    photoCoastal: string;
    photoCourtyard: string;
    amenitiesLabel: string;
    amenitiesHint: string;
    amenityPresets: string[];
  };
  auth: {
    title: string;
    subtitle: string;
    googleButton: string;
    emailNotice: string;
    signedInAs: string;
  };
  footer: {
    tagline: string;
    advisoryDesks: string;
    newsletterTitle: string;
    newsletterDesc: string;
    newsletterPlaceholder: string;
    subscribe: string;
    subscribedSuccess: string;
    subscriptionFailed: string;
    rights: string;
  };
  toasts: {
    welcomeTitle: string;
    welcomeBody: string;
    signedOutTitle: string;
    signedOutBody: string;
    removedSaved: string;
    residenceSaved: string;
    viewingConfirmed: string;
    inquirySent: string;
    viewingScheduled: string;
    inquiryDelivered: string;
    leadUpdated: string;
    desktopPushTitle: string;
    desktopPushBody: string;
    residencePublished: string;
    residenceUpdated: string;
    residenceRemoved: string;
    residenceRemovedBody: string;
    invalidEmail: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  en: {
    common: {
      light: 'Light',
      dark: 'Dark',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      close: 'Close',
      cancel: 'Cancel',
      tour: 'Tour',
      remove: 'Remove',
      advisor: 'Advisor',
      role: 'Role',
      upTo: 'Up to',
    },
    nav: {
      explore: 'Portfolio',
      virtualTours: 'Virtual Tours',
      mapView: 'Map Explorer',
      portal: 'Dashboards',
      signIn: 'Sign In',
      signOut: 'Sign Out',
    },
    portfolio: {
      eyebrow: 'Curated Residences',
      heading: 'Architectural Portfolio',
      emptyMatch: 'No residences match those criteria',
      returnToPortfolio: 'Return to Portfolio',
      browsePortfolio: 'Browse Portfolio',
    },
    hero: {
      eyebrow: 'Private Architectural Collection',
      headline: 'Residences defined by horizon, light, and permanence',
      subheadline:
        'Explore vetted Philippine trophy estates with 360-degree virtual walkthroughs, interactive location mapping, and direct advisor messaging.',
      launchTour: 'Launch Virtual Tour',
      messageAgent: 'Message Agent',
      scheduleViewing: 'Schedule Viewing',
      previous: 'Previous',
      next: 'Next',
      offeringValuation: 'Offering Valuation',
    },
    search: {
      locationPlaceholder: 'Search city, province, or residence...',
      allTypes: 'All Types',
      villa: 'Villa',
      penthouse: 'Penthouse',
      chalet: 'Chalet',
      townhouse: 'Townhouse',
      estate: 'Estate',
      maxPrice: 'Max Price',
      anyPrice: 'Any Price',
      minBeds: 'Bedrooms',
      anyBeds: 'Any Beds',
      virtualTourOnly: 'Virtual Tour Only',
      sortBy: 'Sort',
      sortFeatured: 'Featured',
      sortPriceDesc: 'Price: High to Low',
      sortPriceAsc: 'Price: Low to High',
      sortSqftDesc: 'Largest Area',
      resultsCount: 'residences',
      resetFilters: 'Reset',
    },
    cards: {
      beds: 'Beds',
      baths: 'Baths',
      sqft: 'sq ft',
      virtualTour: 'Virtual Tour',
      messageAgent: 'Message',
      scheduleTour: 'Schedule',
      saveEstate: 'Save',
      saved: 'Saved',
      locateOnMap: 'Locate on Map',
      viewDetails: 'View Details',
      inspectPhotos: 'View Photos & Details',
      statusActive: 'Available',
      statusPending: 'In Escrow',
      statusSold: 'Sold',
      amenitiesCount: 'Amenities',
    },
    details: {
      overview: 'Architectural Overview',
      galleryTitle: 'Picture Gallery & Room Details',
      highlightsTitle: 'Key Highlights',
      amenitiesTitle: 'Property Amenities & Estate Inclusions',
      amenityCategories: {
        wellness: 'Pool, Spa & Wellness',
        interior: 'Culinary, Smart & Living',
        security: 'Security, Power & Utilities',
        grounds: 'Grounds, Access & Parking',
      },
      specsTitle: 'Residence Specifications',
      propertyType: 'Property Type',
      floorArea: 'Floor Area',
      coordinates: 'Coordinates',
      photoLabel: 'Photo',
      of: 'of',
      hotspotDetails: 'Architectural Feature Details',
      tapHotspotHint: 'Select any highlighted marker on the photo to inspect craftsmanship details.',
      openTour: 'Open 360° Virtual Tour',
      viewOnMap: 'Locate on Map',
      advisoryTitle: 'Exclusive Listing Advisory',
      privateConcierge: 'Direct Philippine Private Concierge',
      sqmLabel: 'sq m',
    },
    map: {
      eyebrow: 'Geospatial Portfolio',
      sectionTitle: 'Philippines Location Explorer',
      sectionSubtitle: 'Select any marker to inspect architectural specifications, pricing, and private viewing availability.',
      viewDetails: 'Launch Tour',
      centerOnList: 'Fit All Estates',
      missingKeyNotice: 'Google Maps API key pending configuration.',
      unavailableTitle: 'Interactive Map Unavailable',
      unavailableDesc: 'Unable to load map tiles right now. Use the location directory beside this panel to browse coordinates and launch tours.',
    },
    tour: {
      modalTitle: 'Interactive 360° Spatial Walkthrough',
      panHint: 'Drag across the panorama to inspect architectural details or select highlighted rooms below.',
      roomsLabel: 'Residence Spaces',
      materialsLabel: 'Materiality',
      dimensionsLabel: 'Dimensions',
      closeTour: 'Close Tour',
      magnify: 'Toggle magnification',
      panLeft: 'Pan left',
      panRight: 'Pan right',
    },
    schedule: {
      concierge: 'Private Viewing Concierge',
      inPerson: 'In-Person',
      liveVirtual: 'Live Virtual',
      preferredDate: 'Preferred Date',
      notesLabel: 'Notes for Advisor',
      notesPlaceholder: 'Share preferred arrival time, financing context, or inspection priorities...',
      confirming: 'Confirming...',
      confirmRequest: 'Confirm Viewing Request',
      signInConfirm: 'Sign In & Confirm',
      defaultRequestMessage: 'Requesting a private viewing tour.',
    },
    chat: {
      noThreadsTitle: 'No Direct Conversations Yet',
      noThreadsDesc: 'Select the Message icon on any residence to open a real-time private channel with its listing advisor.',
      inputPlaceholder: 'Write a message to your advisor or client...',
      send: 'Send',
      advisorPrefix: 'Advisor',
    },
    notifications: {
      desktopActive: 'Desktop push alerts active',
      inAppActive: 'In-app push active',
      emptyState: 'No notifications yet. New messages and viewing confirmations appear here in real time.',
    },
    analytics: {
      managedValue: 'Managed Portfolio Value',
      activeResidencesSuffix: 'active residences',
      liveLeads: 'Live Lead Volume',
      realtimeInquiries: 'Real-time Firestore inquiries',
      conversionRate: 'Viewing Conversion Rate',
      inquiriesToTours: 'Inquiries to scheduled tours',
      activeDialogues: 'Active Advisor Dialogues',
      chatChannels: 'Client-agent chat channels',
      trendSubtitle: '6-month rolling inquiry volume vs confirmed private viewings',
      pipelineSubtitle: 'Combined portfolio stage distribution including live leads',
      inquiriesLabel: 'Inquiries',
      scheduledToursLabel: 'Scheduled Tours',
      leadsLabel: 'Leads',
      stageNew: 'New',
      stageContacted: 'Contacted',
      stageScheduled: 'Scheduled',
      stageClosed: 'Closed',
    },
    dashboard: {
      workspaceAccount: 'Workspace Account',
      clientTab: 'Client Suite',
      agentTab: 'Agent Desk',
      adminTab: 'Admin & Analytics',
      chatTab: 'Direct Messages',
      notificationsTitle: 'Real-Time Notifications',
      markAllRead: 'Mark all read',
      enableBrowserPush: 'Enable Desktop Push',
      savedEstates: 'Saved Residences',
      noSavedText: 'No saved residences yet. Bookmark properties in the portfolio to track them here.',
      myInquiries: 'Viewing Requests & Inquiries',
      noInquiriesText: 'No viewing requests submitted yet.',
      noLeadsText: 'No client leads assigned yet.',
      agentListings: 'Managed Listings',
      leadPipeline: 'Lead & Inquiry Pipeline',
      createListing: 'Publish New Residence',
      analyticsTitle: 'Conversion & Portfolio Analytics',
      adminSubtitle: 'Real-time platform metrics, conversion pipelines, and RBAC governance',
      conversionTrend: 'Monthly Inquiries & Viewing Conversions',
      pipelineByStage: 'Active Lead Funnel by Stage',
      userRolesTitle: 'User & Advisor Permissions',
      syncPortfolio: 'Publish Curated Portfolio to Firestore',
      colResidence: 'Residence',
      colMode: 'Mode',
      colDate: 'Preferred Date',
      colStatus: 'Status',
      colClient: 'Client',
      colStage: 'Stage',
      colLocation: 'Location',
      colPrice: 'Price',
      colActions: 'Actions',
      colMember: 'Member',
      colEmail: 'Email',
      colLocale: 'Language',
      colRole: 'Role',
      publishFormTitle: 'Publish New Architectural Listing',
      phTitle: 'Residence Title',
      phCity: 'City',
      phCountry: 'Country',
      phPrice: 'Price PHP (₱)',
      phSqft: 'Sq Ft',
      phBedrooms: 'Bedrooms',
      phBathrooms: 'Bathrooms',
      phLat: 'Latitude',
      phLng: 'Longitude',
      phDescription: 'Architectural description...',
      publishing: 'Publishing...',
      publishButton: 'Publish to Firestore',
      roleClient: 'Client',
      roleAgent: 'Agent',
      roleAdmin: 'Admin',
      photoLimestone: 'Limestone Estate Photo',
      photoCliffside: 'Cliffside Villa Photo',
      photoPenthouse: 'Penthouse Living Photo',
      photoAlpine: 'Alpine Chalet Photo',
      photoCoastal: 'Coastal Villa Photo',
      photoCourtyard: 'Courtyard Townhouse Photo',
      amenitiesLabel: 'Property Amenities (select up to 6)',
      amenitiesHint: 'Included amenities highlight key selling inclusions for buyers.',
      amenityPresets: [
        'Private Infinity Pool',
        '100% Standby Generator & Solar',
        '24/7 Gated Security & CCTV',
        'Show & Dirty Service Kitchen',
        'Covered Multi-Car Garage & EV Ready',
        'Driver & Staff Quarters',
      ],
    },
    auth: {
      title: 'Private Client & Advisor Access',
      subtitle: 'Authenticate securely with Google to save residences, message listing advisors, and manage portfolios.',
      googleButton: 'Continue with Google',
      emailNotice: 'Verified Google accounts automatically unlock saved portfolios, instant chat, and viewing scheduling.',
      signedInAs: 'Signed in as',
    },
    footer: {
      tagline: 'Curating architectural landmarks across Metro Manila, Palawan, Cebu, and the Philippine archipelago.',
      advisoryDesks: 'Philippines Advisory Desks',
      newsletterTitle: 'Private Market Dispatch',
      newsletterDesc: 'Receive off-market architectural briefs and quarterly conversion reports.',
      newsletterPlaceholder: 'Enter your email address',
      subscribe: 'Subscribe',
      subscribedSuccess: 'Confirmed. You are subscribed to Private Market Dispatch.',
      subscriptionFailed: 'Subscription failed.',
      rights: 'Aurelia Estates Philippines. All rights reserved.',
    },
    toasts: {
      welcomeTitle: 'Welcome to Aurelia Estates',
      welcomeBody: 'Authenticated securely with Google.',
      signedOutTitle: 'Signed Out',
      signedOutBody: 'Your session has ended.',
      removedSaved: 'Removed from Saved',
      residenceSaved: 'Residence Saved',
      viewingConfirmed: 'Viewing Request Confirmed',
      inquirySent: 'Advisor Inquiry Sent',
      viewingScheduled: 'Viewing Scheduled',
      inquiryDelivered: 'Inquiry Delivered',
      leadUpdated: 'Lead Updated',
      desktopPushTitle: 'Desktop Notifications Enabled',
      desktopPushBody: 'You will receive real-time alerts for messages and tours.',
      residencePublished: 'Residence Published',
      residenceUpdated: 'Residence Updated',
      residenceRemoved: 'Residence Removed',
      residenceRemovedBody: 'Listing deleted from Firestore.',
      invalidEmail: 'Please enter a valid email address.',
    },
  },
  tl: {
    common: {
      light: 'Maliwanag',
      dark: 'Madilim',
      lightMode: 'Maliwanag na Tema',
      darkMode: 'Madilim na Tema',
      close: 'Isara',
      cancel: 'Kanselahin',
      tour: 'Tour',
      remove: 'Alisin',
      advisor: 'Ahente',
      role: 'Tungkulin',
      upTo: 'Hanggang',
    },
    nav: {
      explore: 'Mga Ari-arian',
      virtualTours: 'Virtual Tour',
      mapView: 'Mapa ng Lokasyon',
      portal: 'Mga Dashboard',
      signIn: 'Mag-Sign In',
      signOut: 'Mag-Sign Out',
    },
    portfolio: {
      eyebrow: 'Mga Piling Tahanan',
      heading: 'Koleksyon ng Arkitektura',
      emptyMatch: 'Walang tahanang tugma sa iyong hinahanap',
      returnToPortfolio: 'Bumalik sa Mga Ari-arian',
      browsePortfolio: 'Tingnan ang Koleksyon',
    },
    hero: {
      eyebrow: 'Pribadong Koleksyon ng Arkitektura',
      headline: 'Mga tahanang hinubog ng liwanag, tanawin, at katatagan',
      subheadline:
        'Tuklasin ang mga piling ari-arian sa Pilipinas na may 360-degree virtual tour, interaktibong mapa, at direktang pakikipag-ugnayan sa ahente.',
      launchTour: 'Buksan ang Virtual Tour',
      messageAgent: 'Magpadala ng Mensahe',
      scheduleViewing: 'Magpa-iskedyul ng Bisita',
      previous: 'Nakaraan',
      next: 'Susunod',
      offeringValuation: 'Halaga ng Ari-arian',
    },
    search: {
      locationPlaceholder: 'Maghanap ng lungsod, lalawigan, o tahanan...',
      allTypes: 'Lahat ng Uri',
      villa: 'Villa',
      penthouse: 'Penthouse',
      chalet: 'Chalet',
      townhouse: 'Townhouse',
      estate: 'Estate',
      maxPrice: 'Pinakamataas na Presyo',
      anyPrice: 'Kahit Anong Presyo',
      minBeds: 'Mga Silid-tulugan',
      anyBeds: 'Kahit Ilan',
      virtualTourOnly: 'May Virtual Tour Lamang',
      sortBy: 'Ayusin',
      sortFeatured: 'Itinatampok',
      sortPriceDesc: 'Presyo: Pinakamataas muna',
      sortPriceAsc: 'Presyo: Pinakamababa muna',
      sortSqftDesc: 'Pinakamalawak',
      resultsCount: 'mga tahanan',
      resetFilters: 'I-reset',
    },
    cards: {
      beds: 'Silid',
      baths: 'Banyo',
      sqft: 'sq ft',
      virtualTour: 'Virtual Tour',
      messageAgent: 'Mensahe',
      scheduleTour: 'Iskedyul',
      saveEstate: 'I-save',
      saved: 'Nai-save',
      locateOnMap: 'Hanapin sa Mapa',
      viewDetails: 'Tingnan ang Detalye',
      inspectPhotos: 'Mga Larawan at Detalye',
      statusActive: 'Available',
      statusPending: 'Nakalaan',
      statusSold: 'Nabili na',
      amenitiesCount: 'Mga Amenidad',
    },
    details: {
      overview: 'Pangkalahatang Impormasyon',
      galleryTitle: 'Mga Larawan at Detalye ng Silid',
      highlightsTitle: 'Mga Pangunahing Tampok',
      amenitiesTitle: 'Mga Amenidad at Kasama sa Ari-arian',
      amenityCategories: {
        wellness: 'Pool, Spa at Kalusugan',
        interior: 'Kusina, Smart Home at Salas',
        security: 'Seguridad, Kuryente at Tubig',
        grounds: 'Bakuran, Daanan at Paradahan',
      },
      specsTitle: 'Mga Espesipikasyon ng Tahanan',
      propertyType: 'Uri ng Ari-arian',
      floorArea: 'Laki ng Sahig',
      coordinates: 'Lokasyon (GPS)',
      photoLabel: 'Larawan',
      of: 'ng',
      hotspotDetails: 'Detalye ng Arkitektura',
      tapHotspotHint: 'Pindutin ang anumang marka sa larawan upang mabasa ang detalye ng disenyo.',
      openTour: 'Buksan ang 360° Virtual Tour',
      viewOnMap: 'Hanapin sa Mapa',
      advisoryTitle: 'Eksklusibong Tagapayo',
      privateConcierge: 'Direktang Konsiyerto sa Pilipinas',
      sqmLabel: 'sq m',
    },
    map: {
      eyebrow: 'Mapa ng mga Ari-arian',
      sectionTitle: 'Tagahanap ng Lokasyon sa Pilipinas',
      sectionSubtitle: 'Pumili ng marker sa mapa upang makita ang detalye ng bahay, presyo, at iskedyul ng pagbisita.',
      viewDetails: 'Buksan ang Tour',
      centerOnList: 'Ipakita Lahat',
      missingKeyNotice: 'Kinakailangan ang Google Maps API key.',
      unavailableTitle: 'Hindi Magamit ang Mapa Ngayon',
      unavailableDesc: 'Hindi ma-load ang mapa sa ngayon. Gamitin ang listahan sa tabi upang makita ang lokasyon at magbukas ng virtual tour.',
    },
    tour: {
      modalTitle: 'Interaktibong 360° Virtual Walkthrough',
      panHint: 'I-drag ang larawan upang tingnan ang buong espasyo o pumili ng silid sa gilid.',
      roomsLabel: 'Mga Espasyo ng Tahanan',
      materialsLabel: 'Mga Materyales',
      dimensionsLabel: 'Sukat',
      closeTour: 'Isara ang Tour',
      magnify: 'I-zoom ang larawan',
      panLeft: 'Ikot pakaliwa',
      panRight: 'Ikot pakanan',
    },
    schedule: {
      concierge: 'Tagapag-iskedyul ng Pribadong Bisita',
      inPerson: 'Personal na Bisita',
      liveVirtual: 'Live na Virtual',
      preferredDate: 'Nais na Petsa',
      notesLabel: 'Tala para sa Ahente',
      notesPlaceholder: 'Ilagay ang nais na oras ng pagdating o mga nais suriin sa tahanan...',
      confirming: 'Kinukumpirma...',
      confirmRequest: 'Kumpirmahin ang Iskedyul',
      signInConfirm: 'Mag-Sign In at Kumpirmahin',
      defaultRequestMessage: 'Humihiling ng pribadong pagbisita.',
    },
    chat: {
      noThreadsTitle: 'Wala Pang Direktang Usapan',
      noThreadsDesc: 'Pindutin ang icon ng Mensahe sa alinmang ari-arian upang makipag-chat sa ahente.',
      inputPlaceholder: 'Sumulat ng mensahe sa iyong ahente o kliyente...',
      send: 'Ipadala',
      advisorPrefix: 'Ahente',
    },
    notifications: {
      desktopActive: 'Naka-on ang desktop push',
      inAppActive: 'Aktibo ang abiso sa app',
      emptyState: 'Wala pang abiso. Ang mga bagong mensahe at iskedyul ay lalabas dito.',
    },
    analytics: {
      managedValue: 'Kabuuang Halaga ng Portfolio',
      activeResidencesSuffix: 'aktibong tahanan',
      liveLeads: 'Dami ng mga Lead',
      realtimeInquiries: 'Mga real-time na tanong sa Firestore',
      conversionRate: 'Antas ng Nakumpirmang Bisita',
      inquiriesToTours: 'Mula tanong patungong iskedyul',
      activeDialogues: 'Mga Aktibong Usapan',
      chatChannels: 'Channel ng chat ng kliyente at ahente',
      trendSubtitle: '6-buwang ulat ng mga tanong kumpara sa mga nakumpirmang bisita',
      pipelineSubtitle: 'Bilang ng mga lead ayon sa yugto',
      inquiriesLabel: 'Mga Tanong',
      scheduledToursLabel: 'Mga Nakaiskedyul na Tour',
      leadsLabel: 'Mga Lead',
      stageNew: 'Bago',
      stageContacted: 'Nakausap',
      stageScheduled: 'Nakaiskedyul',
      stageClosed: 'Sarado',
    },
    dashboard: {
      workspaceAccount: 'Account sa Workspace',
      clientTab: 'Panel ng Kliyente',
      agentTab: 'Panel ng Ahente',
      adminTab: 'Admin at Analitika',
      chatTab: 'Direktang Mensahe',
      notificationsTitle: 'Real-Time na Abiso',
      markAllRead: 'Markahang nabasa lahat',
      enableBrowserPush: 'I-on ang Desktop Push',
      savedEstates: 'Mga Nai-save na Ari-arian',
      noSavedText: 'Wala pang nai-save na bahay. I-bookmark ang mga tahanan upang masubaybayan dito.',
      myInquiries: 'Mga Hiling sa Pagbisita at Tanong',
      noInquiriesText: 'Wala pang naipapadalang hiling sa pagbisita.',
      noLeadsText: 'Wala pang nakatalagang lead.',
      agentListings: 'Mga Pinamamahalaang Ari-arian',
      leadPipeline: 'Talaan ng mga Kliyente at Lead',
      createListing: 'Magdagdag ng Bagong Ari-arian',
      analyticsTitle: 'Analitika ng Benta at Pagbabago',
      adminSubtitle: 'Real-time na sukatan ng platform, mga lead, at pamamahala ng pahintulot',
      conversionTrend: 'Buwanang Tanong at Nakumpirmang Bisita',
      pipelineByStage: 'Bilang ng mga Lead bawat Yugto',
      userRolesTitle: 'Mga Gumagamit at Pahintulot',
      syncPortfolio: 'I-publish ang Portfolio sa Firestore',
      colResidence: 'Tahanan',
      colMode: 'Paraan',
      colDate: 'Petsa',
      colStatus: 'Katayuan',
      colClient: 'Kliyente',
      colStage: 'Yugto',
      colLocation: 'Lokasyon',
      colPrice: 'Presyo',
      colActions: 'Aksyon',
      colMember: 'Miyembro',
      colEmail: 'Email',
      colLocale: 'Wika',
      colRole: 'Tungkulin',
      publishFormTitle: 'Maglathala ng Bagong Ari-arian',
      phTitle: 'Pangalan ng Tahanan',
      phCity: 'Lungsod',
      phCountry: 'Bansa',
      phPrice: 'Presyo sa PHP (₱)',
      phSqft: 'Sukat (Sq Ft)',
      phBedrooms: 'Mga Silid-tulugan',
      phBathrooms: 'Mga Banyo',
      phLat: 'Latitude',
      phLng: 'Longitude',
      phDescription: 'Paglalarawan ng arkitektura...',
      publishing: 'Naglalathala...',
      publishButton: 'I-publish sa Firestore',
      roleClient: 'Kliyente',
      roleAgent: 'Ahente',
      roleAdmin: 'Admin',
      photoLimestone: 'Larawan ng Limestone Estate',
      photoCliffside: 'Larawan ng Cliffside Villa',
      photoPenthouse: 'Larawan ng Penthouse Living',
      photoAlpine: 'Larawan ng Alpine Chalet',
      photoCoastal: 'Larawan ng Coastal Villa',
      photoCourtyard: 'Larawan ng Courtyard Townhouse',
      amenitiesLabel: 'Mga Amenidad ng Ari-arian (pumili ng hanggang 6)',
      amenitiesHint: 'Ipinapakita sa mga mamimili ang mga tampok at kasama sa bahay.',
      amenityPresets: [
        'Pribadong Infinity Pool',
        '100% Backup Generator at Solar',
        '24/7 Gated Security at CCTV',
        'Show Kitchen at Dirty Kitchen',
        'Malaking Garahe na may EV Charger',
        'Kwarto ng Drayber at Kasambahay',
      ],
    },
    auth: {
      title: 'Access ng Kliyente at Ahente',
      subtitle: 'Mag-sign in gamit ang Google upang makapag-save ng bahay, makipag-chat sa ahente, at mamahala ng listing.',
      googleButton: 'Magpatuloy gamit ang Google',
      emailNotice: 'Ang beripikadong Google account ay may instant access sa chat, iskedyul, at mga dashboard.',
      signedInAs: 'Naka-sign in bilang',
    },
    footer: {
      tagline: 'Nangunguna sa mga natatanging arkitektura sa Metro Manila, Palawan, Cebu, at buong Pilipinas.',
      advisoryDesks: 'Mga Tanggapan sa Pilipinas',
      newsletterTitle: 'Pribadong Balita sa Merkado',
      newsletterDesc: 'Tumanggap ng mga eksklusibong ulat sa ari-arian at merkado.',
      newsletterPlaceholder: 'Ilagay ang iyong email',
      subscribe: 'Mag-subscribe',
      subscribedSuccess: 'Kumpirmado. Nakarehistro ka na sa aming newsletter.',
      subscriptionFailed: 'Nabigo ang pag-subscribe.',
      rights: 'Aurelia Estates Philippines. Nakalaan ang lahat ng karapatan.',
    },
    toasts: {
      welcomeTitle: 'Maligayang Pagdating sa Aurelia Estates',
      welcomeBody: 'Matagumpay na naka-sign in gamit ang Google.',
      signedOutTitle: 'Naka-Sign Out na',
      signedOutBody: 'Natapos na ang iyong sesyon.',
      removedSaved: 'Inalis sa mga Nai-save',
      residenceSaved: 'Nai-save ang Tahanan',
      viewingConfirmed: 'Nakumpirma ang Hiling sa Bisita',
      inquirySent: 'Naipadala ang Tanong sa Ahente',
      viewingScheduled: 'Naiskedyul ang Pagbisita',
      inquiryDelivered: 'Naipadala ang Tanong',
      leadUpdated: 'Na-update ang Lead',
      desktopPushTitle: 'Naka-on ang mga Abiso',
      desktopPushBody: 'Makakatanggap ka ng real-time na abiso para sa mga mensahe at bisita.',
      residencePublished: 'Nailathala ang Tahanan',
      residenceUpdated: 'Na-update ang Tahanan',
      residenceRemoved: 'Inalis ang Tahanan',
      residenceRemovedBody: 'Nabura ang listing sa Firestore.',
      invalidEmail: 'Mangyaring maglagay ng wastong email address.',
    },
  },
  ilo: {
    common: {
      light: 'Nalawag',
      dark: 'Nasipnget',
      lightMode: 'Nalawag a Tema',
      darkMode: 'Nasipnget a Tema',
      close: 'Iserra',
      cancel: 'Kanselaren',
      tour: 'Tour',
      remove: 'Ikkaten',
      advisor: 'Ahente',
      role: 'Akem',
      upTo: 'Agingga',
    },
    nav: {
      explore: 'Dagiti Sanikua',
      virtualTours: 'Virtual Tour',
      mapView: 'Mapa ti Lugar',
      portal: 'Dagiti Dashboard',
      signIn: 'Sumrek',
      signOut: 'Rummuar',
    },
    portfolio: {
      eyebrow: 'Napili a Pagtaengan',
      heading: 'Koleksion ti Arkitektura',
      emptyMatch: 'Awan ti pagtaengan a maitutop iti birbirokem',
      returnToPortfolio: 'Agsubli kadagiti Sanikua',
      browsePortfolio: 'Kitaen ti Koleksion',
    },
    hero: {
      eyebrow: 'Pribado a Koleksion ti Arkitektura',
      headline: 'Dagiti pagtaengan a binukel ti lawag, buya, ken kinatibker',
      subheadline:
        'Sukisoken dagiti napili a pagtaengan iti Pilipinas nga addaan 360-degree virtual tour, mapa ti lokasion, ken direkta a pannakisarita kadagiti ahente.',
      launchTour: 'Luktan ti Virtual Tour',
      messageAgent: 'Kontaken ti Ahente',
      scheduleViewing: 'Agpaiskediul ti Bisita',
      previous: 'Immun-una',
      next: 'Sumaruno',
      offeringValuation: 'Presio ti Pagtaengan',
    },
    search: {
      locationPlaceholder: 'Agbirok ti siudad, probinsia, wenno pagtaengan...',
      allTypes: 'Amin a Kita',
      villa: 'Villa',
      penthouse: 'Penthouse',
      chalet: 'Chalet',
      townhouse: 'Townhouse',
      estate: 'Estate',
      maxPrice: 'Kangatoan a Presio',
      anyPrice: 'Aniaman a Presio',
      minBeds: 'Kuarto a Pagiddaan',
      anyBeds: 'Aniaman a Bilang',
      virtualTourOnly: 'Addaan Virtual Tour Laeng',
      sortBy: 'Urnosen',
      sortFeatured: 'Naitampok',
      sortPriceDesc: 'Presio: Kangatoan nga umuna',
      sortPriceAsc: 'Presio: Kababaan nga umuna',
      sortSqftDesc: 'Kalawaan',
      resultsCount: 'dagiti pagtaengan',
      resetFilters: 'I-reset',
    },
    cards: {
      beds: 'Kuarto',
      baths: 'Banio',
      sqft: 'sq ft',
      virtualTour: 'Virtual Tour',
      messageAgent: 'Mensahe',
      scheduleTour: 'Iskediul',
      saveEstate: 'Idulin',
      saved: 'Naidulin',
      locateOnMap: 'Kitaen iti Mapa',
      viewDetails: 'Kitaen ti Detalye',
      inspectPhotos: 'Dagiti Ladawan ken Detalye',
      statusActive: 'Magun-od',
      statusPending: 'Nakareserba',
      statusSold: 'Nailako',
      amenitiesCount: 'Dagiti Amenidad',
    },
    details: {
      overview: 'Pakabuklan nga Impormasion',
      galleryTitle: 'Dagiti Ladawan ken Detalye ti Kuarto',
      highlightsTitle: 'Dagiti Kangrunaan a Tampok',
      amenitiesTitle: 'Dagiti Amenidad ken Paset ti Sanikua',
      amenityCategories: {
        wellness: 'Pool, Spa ken Salun-at',
        interior: 'Kosina, Smart Home ken Salas',
        security: 'Seguridad, Koriente ken Danum',
        grounds: 'Paraangan, Sangladan ken Paradahan',
      },
      specsTitle: 'Dagiti Detalye ti Pagtaengan',
      propertyType: 'Kita ti Sanikua',
      floorArea: 'Kalawa ti Daga ken Balay',
      coordinates: 'Lokasion (GPS)',
      photoLabel: 'Ladawan',
      of: 'iti',
      hotspotDetails: 'Detalye ti Arkitektura',
      tapHotspotHint: 'Pinduten ti aniaman a marka iti ladawan tapno mabasa ti detalye.',
      openTour: 'Luktan ti 360° Virtual Tour',
      viewOnMap: 'Kitaen iti Mapa',
      advisoryTitle: 'Eksklusibo nga Ahente',
      privateConcierge: 'Direkta a Serbisio iti Pilipinas',
      sqmLabel: 'sq m',
    },
    map: {
      eyebrow: 'Mapa dagiti Sanikua',
      sectionTitle: 'Agbirok iti Mapa ti Pilipinas',
      sectionSubtitle: 'Piliem ti aniaman a marka iti mapa tapno makita ti detalye, presio, ken iskediul ti panagbisita.',
      viewDetails: 'Luktan ti Tour',
      centerOnList: 'Ipakita Amin',
      missingKeyNotice: 'Masapul ti Google Maps API key.',
      unavailableTitle: 'Saan a Magun-od ti Mapa Ita',
      unavailableDesc: 'Saan a maipakita ti mapa ita. Usarem ti listaan iti abay tapno makita dagiti lugar ken maluktan ti virtual tour.',
    },
    tour: {
      modalTitle: 'Interaktibo a 360° Virtual Walkthrough',
      panHint: 'Guyuden ti ladawan tapno kitaen ti intero a lugar wenno piliem dagiti kuarto iti baba.',
      roomsLabel: 'Dagiti Kuarto ken Espasio',
      materialsLabel: 'Dagiti Materyales',
      dimensionsLabel: 'Kadakkel',
      closeTour: 'Iserra ti Tour',
      magnify: 'Padakkelen ti ladawan',
      panLeft: 'Ibelleng iti kanigid',
      panRight: 'Ibelleng iti kanawan',
    },
    schedule: {
      concierge: 'Serbisio ti Panagpaiskediul',
      inPerson: 'Personal a Bisita',
      liveVirtual: 'Live a Virtual',
      preferredDate: 'Kayat a Petsa',
      notesLabel: 'Nota para iti Ahente',
      notesPlaceholder: 'Isurat ti oras a kayatmo wenno dagiti detalye a kayatmo a kitaen...',
      confirming: 'Kumpirmaren...',
      confirmRequest: 'Kumpirmaren ti Iskediul',
      signInConfirm: 'Sumrek ken Kumpirmaren',
      defaultRequestMessage: 'Agkidkiddaw ti pribado a panagbisita.',
    },
    chat: {
      noThreadsTitle: 'Awan Pay ti Direkta a Saritaan',
      noThreadsDesc: 'Pinduten ti icon ti Mensahe iti aniaman a pagtaengan tapno makisarita iti ahente.',
      inputPlaceholder: 'Agsurat ti mensahe para iti ahente wenno kliyente...',
      send: 'Ipatulod',
      advisorPrefix: 'Ahente',
    },
    notifications: {
      desktopActive: 'Aktibo ti desktop push',
      inAppActive: 'Aktibo ti pakaammo iti app',
      emptyState: 'Awan pay ti pakaammo. Dagiti baro a mensahe ken iskediul ket agparang ditoy.',
    },
    analytics: {
      managedValue: 'Dagup a Balor ti Portfolio',
      activeResidencesSuffix: 'aktibo a pagtaengan',
      liveLeads: 'Bilang dagiti Lead',
      realtimeInquiries: 'Dagus a saludsod iti Firestore',
      conversionRate: 'Porsiento ti Nakumpirma a Bisita',
      inquiriesToTours: 'Manipud saludsod agingga iti iskediul',
      activeDialogues: 'Aktibo a Pannakisarita',
      chatChannels: 'Chat ti kliyente ken ahente',
      trendSubtitle: '6-bulan a panagkita kadagiti saludsod ken nakumpirma a bisita',
      pipelineSubtitle: 'Pannakabingay dagiti lead tunggal tukad',
      inquiriesLabel: 'Dagiti Saludsod',
      scheduledToursLabel: 'Nakaiskediul a Tour',
      leadsLabel: 'Dagiti Lead',
      stageNew: 'Baro',
      stageContacted: 'Nakontak',
      stageScheduled: 'Nakaiskediul',
      stageClosed: 'Naiserpa',
    },
    dashboard: {
      workspaceAccount: 'Account ti Workspace',
      clientTab: 'Panel ti Kliyente',
      agentTab: 'Panel ti Ahente',
      adminTab: 'Admin ken Analitika',
      chatTab: 'Direkta a Mensahe',
      notificationsTitle: 'Dagus a Pakaammo',
      markAllRead: 'Markaan a nabasa amin',
      enableBrowserPush: 'I-on ti Desktop Push',
      savedEstates: 'Naidulin a Pagtaengan',
      noSavedText: 'Awan pay ti naidulin a pagtaengan. Idulin dagiti kayatmo a balay tapno masurot ditoy.',
      myInquiries: 'Dagiti Kiddaw ti Bisita ken Saludsod',
      noInquiriesText: 'Awan pay ti naipatulod a kiddaw ti bisita.',
      noLeadsText: 'Awan pay ti naited a lead.',
      agentListings: 'Imanehar a Sanikua',
      leadPipeline: 'Listaan dagiti Kliyente',
      createListing: 'Mangipablaak ti Baro a Balay',
      analyticsTitle: 'Analitika ti Benta ken Panagbalbaliw',
      adminSubtitle: 'Dagus a datos ti platform, dagiti lead, ken pannakaimaton ti akem',
      conversionTrend: 'Binulan a Saludsod ken Bisita',
      pipelineByStage: 'Dagiti Lead tunggal Tukad',
      userRolesTitle: 'Dagiti Agar-aramat ken Akem',
      syncPortfolio: 'Ipablaak ti Portfolio iti Firestore',
      colResidence: 'Pagtaengan',
      colMode: 'Wagas',
      colDate: 'Petsa',
      colStatus: 'Kasasaad',
      colClient: 'Kliyente',
      colStage: 'Tukad',
      colLocation: 'Lugar',
      colPrice: 'Presio',
      colActions: 'Aramid',
      colMember: 'Kameng',
      colEmail: 'Email',
      colLocale: 'Pagsasao',
      colRole: 'Akem',
      publishFormTitle: 'Mangipablaak ti Baro a Sanikua',
      phTitle: 'Nagan ti Pagtaengan',
      phCity: 'Siudad',
      phCountry: 'Pagilian',
      phPrice: 'Presio iti PHP (₱)',
      phSqft: 'Kalawa (Sq Ft)',
      phBedrooms: 'Kuarto',
      phBathrooms: 'Banio',
      phLat: 'Latitude',
      phLng: 'Longitude',
      phDescription: 'Deskripsion ti arkitektura...',
      publishing: 'Maipabpablaak...',
      publishButton: 'Ipablaak iti Firestore',
      roleClient: 'Kliyente',
      roleAgent: 'Ahente',
      roleAdmin: 'Admin',
      photoLimestone: 'Ladawan ti Limestone Estate',
      photoCliffside: 'Ladawan ti Cliffside Villa',
      photoPenthouse: 'Ladawan ti Penthouse Living',
      photoAlpine: 'Ladawan ti Alpine Chalet',
      photoCoastal: 'Ladawan ti Coastal Villa',
      photoCourtyard: 'Ladawan ti Courtyard Townhouse',
      amenitiesLabel: 'Dagiti Amenidad ti Sanikua (piliem agingga 6)',
      amenitiesHint: 'Ipakita kadagiti aggatang dagiti napateg nga amenidad ti balay.',
      amenityPresets: [
        'Pribado nga Infinity Pool',
        '100% Backup Generator ken Solar',
        '24/7 Gated Security ken CCTV',
        'Show Kitchen ken Dirty Kitchen',
        'Nalinong a Garahe nga adda EV Ready',
        'Kuarto ti Drayber ken Katulongan',
      ],
    },
    auth: {
      title: 'Pribado a Serrek ti Kliyente ken Ahente',
      subtitle: 'Ag-sign in babaen ti Google tapno maidulin dagiti pagtaengan ken makisarita kadagiti ahente.',
      googleButton: 'Agtultuloy babaen ti Google',
      emailNotice: 'Ti beripikado a Google account ket makaala ti dagus a chat ken panagpaiskediul.',
      signedInAs: 'Nakastrek kas',
    },
    footer: {
      tagline: 'Mangpilpili kadagiti naisangsangayan a pagtaengan iti Metro Manila, Ilocos, Cordillera, Palawan, ken Pilipinas.',
      advisoryDesks: 'Dagiti Opisina iti Pilipinas',
      newsletterTitle: 'Pribado a Damag ti Merkado',
      newsletterDesc: 'Umawat ti eksklusibo a damag ken report maipapan kadagiti sanikua.',
      newsletterPlaceholder: 'Isurat ti email mo',
      subscribe: 'Ag-subscribe',
      subscribedSuccess: 'Nakumpirma. Nakarehistrokan iti newsletter mi.',
      subscriptionFailed: 'Saan a nagballigi ti panag-subscribe.',
      rights: 'Aurelia Estates Philippines. Amin a karbengan ket nasalakniban.',
    },
    toasts: {
      welcomeTitle: 'Naragsak a Panagserrek iti Aurelia Estates',
      welcomeBody: 'Balligi a nakastrek babaen ti Google.',
      signedOutTitle: 'Nakaruar-kan',
      signedOutBody: 'Nalpasen ti sesion mo.',
      removedSaved: 'Naikkat iti Naidulin',
      residenceSaved: 'Naidulin ti Pagtaengan',
      viewingConfirmed: 'Nakumpirma ti Kiddaw ti Bisita',
      inquirySent: 'Naipatulod ti Saludsod iti Ahente',
      viewingScheduled: 'Naiskediul ti Panagbisita',
      inquiryDelivered: 'Naipatulod ti Saludsod',
      leadUpdated: 'Nabaliwan ti Lead',
      desktopPushTitle: 'Na-on dagiti Pakaammo',
      desktopPushBody: 'Umawatka iti dagus a pakaammo para kadagiti mensahe ken tour.',
      residencePublished: 'Naipablaak ti Pagtaengan',
      residenceUpdated: 'Nabaliwan ti Pagtaengan',
      residenceRemoved: 'Naikkat ti Pagtaengan',
      residenceRemovedBody: 'Naikkat ti listing iti Firestore.',
      invalidEmail: 'Pangngaasi ta mangisurat ti umno nga email address.',
    },
  },
  vis: {
    common: {
      light: 'Hayag',
      dark: 'Ngitngit',
      lightMode: 'Hayag nga Tema',
      darkMode: 'Ngitngit nga Tema',
      close: 'Sirad-i',
      cancel: 'Kanselaha',
      tour: 'Tour',
      remove: 'Tangtangon',
      advisor: 'Ahente',
      role: 'Katungdanan',
      upTo: 'Hangtod',
    },
    nav: {
      explore: 'Mga Kabtangan',
      virtualTours: 'Virtual Tour',
      mapView: 'Mapa sa Lokasyon',
      portal: 'Mga Dashboard',
      signIn: 'Sulod',
      signOut: 'Gawas',
    },
    portfolio: {
      eyebrow: 'Piniling mga Panimalay',
      heading: 'Koleksyon sa Arkitektura',
      emptyMatch: 'Walay panimalay nga mitakdo sa imong gipangita',
      returnToPortfolio: 'Balik sa mga Kabtangan',
      browsePortfolio: 'Tan-awa ang Koleksyon',
    },
    hero: {
      eyebrow: 'Pribadong Koleksyon sa Arkitektura',
      headline: 'Mga panimalay nga gihulma sa kahayag, talan-awon, ug kalig-on',
      subheadline:
        'Susiha ang mga piniling kabtangan sa Pilipinas nga adunay 360-degree virtual tour, interaktibong mapa, ug direktang mensahe sa ahente.',
      launchTour: 'Ablihi ang Virtual Tour',
      messageAgent: 'Mensahe sa Ahente',
      scheduleViewing: 'Magpa-iskedyul og Bisita',
      previous: 'Miagi',
      next: 'Sunod',
      offeringValuation: 'Bili sa Kabtangan',
    },
    search: {
      locationPlaceholder: 'Pangitaa ang siyudad, probinsya, o balay...',
      allTypes: 'Tanang Klase',
      villa: 'Villa',
      penthouse: 'Penthouse',
      chalet: 'Chalet',
      townhouse: 'Townhouse',
      estate: 'Estate',
      maxPrice: 'Kinatas-ang Presyo',
      anyPrice: 'Bisag Unsang Presyo',
      minBeds: 'Mga Kwarto',
      anyBeds: 'Bisag Pila',
      virtualTourOnly: 'Naay Virtual Tour Lang',
      sortBy: 'Han-aya',
      sortFeatured: 'Gipakita',
      sortPriceDesc: 'Presyo: Kinatas-an una',
      sortPriceAsc: 'Presyo: Kinaubsan una',
      sortSqftDesc: 'Kinadak-ang Lugar',
      resultsCount: 'mga panimalay',
      resetFilters: 'I-reset',
    },
    cards: {
      beds: 'Kwarto',
      baths: 'Banyo',
      sqft: 'sq ft',
      virtualTour: 'Virtual Tour',
      messageAgent: 'Mensahe',
      scheduleTour: 'Iskedyul',
      saveEstate: 'Tipigi',
      saved: 'Natipigan',
      locateOnMap: 'Pangitaa sa Mapa',
      viewDetails: 'Tan-awa ang Detalye',
      inspectPhotos: 'Mga Hulagway ug Detalye',
      statusActive: 'Mapalit Pa',
      statusPending: 'Gipareserba',
      statusSold: 'Nahalin Na',
      amenitiesCount: 'Mga Amenidad',
    },
    details: {
      overview: 'Kinatibuk-ang Impormasyon',
      galleryTitle: 'Mga Hulagway ug Detalye sa Kwarto',
      highlightsTitle: 'Mga Pangunang Tampok',
      amenitiesTitle: 'Mga Amenidad ug Apil sa Kabtangan',
      amenityCategories: {
        wellness: 'Pool, Spa ug Kaayohan',
        interior: 'Kusina, Smart Home ug Salas',
        security: 'Seguridad, Kuryente ug Tubig',
        grounds: 'Nataran, Agianan ug Parking',
      },
      specsTitle: 'Mga Espesipikasyon sa Balay',
      propertyType: 'Klase sa Kabtangan',
      floorArea: 'Gidak-on sa Salog',
      coordinates: 'Lokasyon (GPS)',
      photoLabel: 'Hulagway',
      of: 'sa',
      hotspotDetails: 'Detalye sa Arkitektura',
      tapHotspotHint: 'Pinduta ang bisan unsang marka sa hulagway aron makita ang detalye.',
      openTour: 'Ablihi ang 360° Virtual Tour',
      viewOnMap: 'Pangitaa sa Mapa',
      advisoryTitle: 'Eksklusibong Ahente',
      privateConcierge: 'Direktang Serbisyo sa Pilipinas',
      sqmLabel: 'sq m',
    },
    map: {
      eyebrow: 'Mapa sa mga Kabtangan',
      sectionTitle: 'Tigtan-aw sa Mapa sa Pilipinas',
      sectionSubtitle: 'Pilia ang bisan unsang marka sa mapa aron makita ang detalye, presyo, ug eskedyul sa pagbisita.',
      viewDetails: 'Ablihi ang Tour',
      centerOnList: 'Ipakita Tanan',
      missingKeyNotice: 'Kinahanglan ang Google Maps API key.',
      unavailableTitle: 'Dili Magamit ang Mapa Karon',
      unavailableDesc: 'Dili ma-load ang mapa karon. Gamita ang listahan sa kilid aron makita ang mga lokasyon ug mag-abli og virtual tour.',
    },
    tour: {
      modalTitle: 'Interaktibong 360° Virtual Walkthrough',
      panHint: 'Guyora ang hulagway aron masusi ang tibuok lugar o pilia ang mga kwarto sa kilid.',
      roomsLabel: 'Mga Espasyo sa Balay',
      materialsLabel: 'Mga Materyales',
      dimensionsLabel: 'Gidak-on',
      closeTour: 'Sirad-i ang Tour',
      magnify: 'Padak-a ang hulagway',
      panLeft: 'Liso sa wala',
      panRight: 'Liso sa tuo',
    },
    schedule: {
      concierge: 'Serbisyo sa Pagpa-iskedyul',
      inPerson: 'Personal nga Bisita',
      liveVirtual: 'Live nga Virtual',
      preferredDate: 'Gusto nga Petsa',
      notesLabel: 'Nota para sa Ahente',
      notesPlaceholder: 'Isulat ang oras sa pag-abot o mga detalye nga gusto nimong tan-awon...',
      confirming: 'Gikumpirmar...',
      confirmRequest: 'Kumpirmaha ang Iskedyul',
      signInConfirm: 'Sulod ug Kumpirmaha',
      defaultRequestMessage: 'Nangayo og pribadong pagbisita.',
    },
    chat: {
      noThreadsTitle: 'Wala Pay Direktang Panag-istorya',
      noThreadsDesc: 'Pinduta ang icon sa Mensahe sa bisan unsang balay aron makig-chat sa ahente.',
      inputPlaceholder: 'Pagsulat og mensahe sa imong ahente o kliyente...',
      send: 'Ipadala',
      advisorPrefix: 'Ahente',
    },
    notifications: {
      desktopActive: 'Aktibo ang desktop push',
      inAppActive: 'Aktibo ang pahibalo sa app',
      emptyState: 'Wala pay pahibalo. Ang mga bag-ong mensahe ug iskedyul makita dinhi.',
    },
    analytics: {
      managedValue: 'Kinatibuk-ang Bili sa Portfolio',
      activeResidencesSuffix: 'aktibong panimalay',
      liveLeads: 'Gidaghanon sa mga Lead',
      realtimeInquiries: 'Mga pangutana sa Firestore karon',
      conversionRate: 'Porsyento sa Nakumpirmang Bisita',
      inquiriesToTours: 'Gikan sa pangutana ngadto sa iskedyul',
      activeDialogues: 'Aktibong Panag-istorya',
      chatChannels: 'Chat sa kliyente ug ahente',
      trendSubtitle: '6-ka-bulan nga taho sa mga pangutana ug nakumpirmang bisita',
      pipelineSubtitle: 'Pagbahin sa mga lead matag yugto',
      inquiriesLabel: 'Mga Pangutana',
      scheduledToursLabel: 'Mga Nakaiskedyul nga Tour',
      leadsLabel: 'Mga Lead',
      stageNew: 'Bag-o',
      stageContacted: 'Nakontak',
      stageScheduled: 'Nakaiskedyul',
      stageClosed: 'Sirado',
    },
    dashboard: {
      workspaceAccount: 'Account sa Workspace',
      clientTab: 'Panel sa Kliyente',
      agentTab: 'Panel sa Ahente',
      adminTab: 'Admin ug Analitika',
      chatTab: 'Direktang Mensahe',
      notificationsTitle: 'Daliang Pahibalo',
      markAllRead: 'Markahi nga nabasa tanan',
      enableBrowserPush: 'I-on ang Desktop Push',
      savedEstates: 'Mga Natipigang Kabtangan',
      noSavedText: 'Wala pay natipigang balay. I-bookmark ang mga panimalay aron masundan dinhi.',
      myInquiries: 'Mga Hangyo sa Bisita ug Pangutana',
      noInquiriesText: 'Wala pay gipadalang hangyo sa pagbisita.',
      noLeadsText: 'Wala pay gihatag nga lead.',
      agentListings: 'Mga Gidumalang Kabtangan',
      leadPipeline: 'Talaan sa mga Kliyente',
      createListing: 'Pagmantala og Bag-ong Balay',
      analyticsTitle: 'Analitika sa Halin ug Pagbag-o',
      adminSubtitle: 'Mga sukod sa platform, pipeline sa mga lead, ug pagdumala sa katungdanan',
      conversionTrend: 'Binulan nga Pangutana ug Bisita',
      pipelineByStage: 'Mga Lead matag Yugto',
      userRolesTitle: 'Mga Gumagamit ug Katungdanan',
      syncPortfolio: 'I-publish ang Portfolio sa Firestore',
      colResidence: 'Panimalay',
      colMode: 'Paagi',
      colDate: 'Petsa',
      colStatus: 'Kahimtang',
      colClient: 'Kliyente',
      colStage: 'Yugto',
      colLocation: 'Lokasyon',
      colPrice: 'Presyo',
      colActions: 'Aksyon',
      colMember: 'Miyembro',
      colEmail: 'Email',
      colLocale: 'Pinulongan',
      colRole: 'Katungdanan',
      publishFormTitle: 'Pagmantala og Bag-ong Kabtangan',
      phTitle: 'Ngalan sa Panimalay',
      phCity: 'Siyudad',
      phCountry: 'Nasod',
      phPrice: 'Presyo sa PHP (₱)',
      phSqft: 'Gidak-on (Sq Ft)',
      phBedrooms: 'Kwarto',
      phBathrooms: 'Banyo',
      phLat: 'Latitude',
      phLng: 'Longitude',
      phDescription: 'Deskripsyon sa arkitektura...',
      publishing: 'Gimantala...',
      publishButton: 'I-publish sa Firestore',
      roleClient: 'Kliyente',
      roleAgent: 'Ahente',
      roleAdmin: 'Admin',
      photoLimestone: 'Hulagway sa Limestone Estate',
      photoCliffside: 'Hulagway sa Cliffside Villa',
      photoPenthouse: 'Hulagway sa Penthouse Living',
      photoAlpine: 'Hulagway sa Alpine Chalet',
      photoCoastal: 'Hulagway sa Coastal Villa',
      photoCourtyard: 'Hulagway sa Courtyard Townhouse',
      amenitiesLabel: 'Mga Amenidad sa Kabtangan (pilia hangtod 6)',
      amenitiesHint: 'Gipakita sa mga mopalit ang mga lakip ug tampok sa balay.',
      amenityPresets: [
        'Pribadong Infinity Pool',
        '100% Backup Generator ug Solar',
        '24/7 Gated Security ug CCTV',
        'Show Kitchen ug Dirty Kitchen',
        'Dakong Garahe nga may EV Ready',
        'Kwarto sa Drayber ug Katabang',
      ],
    },
    auth: {
      title: 'Pribadong Pagsulod sa Kliyente ug Ahente',
      subtitle: 'Pag-sign in gamit ang Google aron matipigan ang mga balay ug makigsulti sa mga ahente.',
      googleButton: 'Padayon gamit ang Google',
      emailNotice: 'Ang beripikadong Google account moabli sa instant chat ug pagpa-iskedyul.',
      signedInAs: 'Naka-sign in isip',
    },
    footer: {
      tagline: 'Nagpili sa mga talagsaong arkitektura sa Metro Manila, Bohol, Cebu, Palawan, ug tibuok Pilipinas.',
      advisoryDesks: 'Mga Opisina sa Pilipinas',
      newsletterTitle: 'Pribadong Balita sa Merkado',
      newsletterDesc: 'Pagdawat og eksklusibong taho sa mga kabtangan ug merkado.',
      newsletterPlaceholder: 'Isulat ang imong email',
      subscribe: 'Mag-subscribe',
      subscribedSuccess: 'Nakompirmar. Narehistro ka na sa among newsletter.',
      subscriptionFailed: 'Napakyas ang pag-subscribe.',
      rights: 'Aurelia Estates Philippines. Tanang katungod gireserba.',
    },
    toasts: {
      welcomeTitle: 'Maayong Pag-abot sa Aurelia Estates',
      welcomeBody: 'Malampusong nakasulod gamit ang Google.',
      signedOutTitle: 'Nakagawas na',
      signedOutBody: 'Nahuman na ang imong sesyon.',
      removedSaved: 'Gitangtang sa Natipigan',
      residenceSaved: 'Natipigan ang Panimalay',
      viewingConfirmed: 'Nakompirmar ang Hangyo sa Bisita',
      inquirySent: 'Napadala ang Pangutana sa Ahente',
      viewingScheduled: 'Naiskedyul ang Pagbisita',
      inquiryDelivered: 'Napadala ang Pangutana',
      leadUpdated: 'Gi-update ang Lead',
      desktopPushTitle: 'Gi-on ang mga Pahibalo',
      desktopPushBody: 'Makadawat ka og real-time nga pahibalo sa mga mensahe ug tour.',
      residencePublished: 'Gimantala ang Panimalay',
      residenceUpdated: 'Gi-update ang Panimalay',
      residenceRemoved: 'Gitangtang ang Panimalay',
      residenceRemovedBody: 'Napapas ang listing sa Firestore.',
      invalidEmail: 'Palihog isulat ang husto nga email address.',
    },
  },
  min: {
    common: {
      light: 'Sahaya',
      dark: 'Madilem',
      lightMode: 'Sahaya a Tema',
      darkMode: 'Madilem a Tema',
      close: 'Sarai',
      cancel: 'Kanselaa',
      tour: 'Tour',
      remove: 'Tangtangon',
      advisor: 'Ahente',
      role: 'Katungdanan',
      upTo: 'Taman sa',
    },
    nav: {
      explore: 'Mga Walay & Lupa',
      virtualTours: 'Virtual Tour',
      mapView: 'Mapa nu Mindanao & PH',
      portal: 'Mga Dashboard',
      signIn: 'Sumoled',
      signOut: 'Lumiyaw',
    },
    portfolio: {
      eyebrow: 'Napili a mga Walay',
      heading: 'Koleksion nu Arkitektura',
      emptyMatch: 'Wara walay a mitugma sa imong gipangita',
      returnToPortfolio: 'Balik sa mga Kabtangan',
      browsePortfolio: 'Tan-awa su Koleksion',
    },
    hero: {
      eyebrow: 'Pribado a Koleksion nu Arkitektura',
      headline: 'Mga walay a pinaligid nu sahaya, palaw, taman sa kalig-on',
      subheadline:
        'Tan-awa su mga napili a kabtangan sa Pilipinas a adun 360-degree virtual tour, mapa nu lokasion, endu direkta a pakipag-istorya sa ahente.',
      launchTour: 'Bukasi su Virtual Tour',
      messageAgent: 'Sulat sa Ahente',
      scheduleViewing: 'Iskedyul su Bisita',
      previous: 'Nauna',
      next: 'Sumunod',
      offeringValuation: 'Presyo nu Walay',
    },
    search: {
      locationPlaceholder: 'Pangitaa su siyudad, probinsya, o walay...',
      allTypes: 'Langon a Klase',
      villa: 'Villa',
      penthouse: 'Penthouse',
      chalet: 'Chalet',
      townhouse: 'Townhouse',
      estate: 'Estate',
      maxPrice: 'Pinakamataas a Presyo',
      anyPrice: 'Bisan Antuna Presyo',
      minBeds: 'Mga Kwarto',
      anyBeds: 'Bisan Pira',
      virtualTourOnly: 'Adun Virtual Tour Bo',
      sortBy: 'Ayosa',
      sortFeatured: 'Pinili',
      sortPriceDesc: 'Presyo: Mataas muna',
      sortPriceAsc: 'Presyo: Mababa muna',
      sortSqftDesc: 'Pinakamalapad',
      resultsCount: 'mga walay',
      resetFilters: 'I-reset',
    },
    cards: {
      beds: 'Kwarto',
      baths: 'Banyo',
      sqft: 'sq ft',
      virtualTour: 'Virtual Tour',
      messageAgent: 'Mensahe',
      scheduleTour: 'Iskedyul',
      saveEstate: 'Tagoa',
      saved: 'Natago',
      locateOnMap: 'Pangitaa sa Mapa',
      viewDetails: 'Tan-awa su Detalye',
      inspectPhotos: 'Mga Larawan endu Detalye',
      statusActive: 'Pwede Pa',
      statusPending: 'Nakareserba',
      statusSold: 'Nabili Den',
      amenitiesCount: 'Mga Amenidad',
    },
    details: {
      overview: 'Kabuuan a Impormasyon',
      galleryTitle: 'Mga Larawan endu Detalye nu Kwarto',
      highlightsTitle: 'Mga Pangunang Tampok',
      amenitiesTitle: 'Mga Amenidad endu Apil sa Kabtangan',
      amenityCategories: {
        wellness: 'Pool, Spa endu Kalusugan',
        interior: 'Kusina, Smart Home endu Salas',
        security: 'Seguridad, Kuryente endu Tubig',
        grounds: 'Bakuran, Daanan endu Parking',
      },
      specsTitle: 'Mga Detalye nu Walay',
      propertyType: 'Klase nu Kabtangan',
      floorArea: 'Lapad nu Salog',
      coordinates: 'Lokasyon (GPS)',
      photoLabel: 'Larawan',
      of: 'sa',
      hotspotDetails: 'Detalye nu Arkitektura',
      tapHotspotHint: 'Pindota su bisan antuna marka sa larawan kanu pagbasa nu detalye.',
      openTour: 'Bukasi su 360° Virtual Tour',
      viewOnMap: 'Pangitaa sa Mapa',
      advisoryTitle: 'Eksklusibo a Ahente',
      privateConcierge: 'Direkta a Serbisyo sa Pilipinas',
      sqmLabel: 'sq m',
    },
    map: {
      eyebrow: 'Mapa nu mga Kabtangan',
      sectionTitle: 'Mapa nu mga Lokasion sa Pilipinas',
      sectionSubtitle: 'Pilia su marka sa mapa kanu detalye nu walay, presyo, endu iskedyul nu bisita.',
      viewDetails: 'Bukasi su Tour',
      centerOnList: 'Pakita Langon',
      missingKeyNotice: 'Kailangan su Google Maps API key.',
      unavailableTitle: 'Di Magamit su Mapa Karon',
      unavailableDesc: 'Di ma-load su mapa karon. Gamita su listahan sa kilid kanu pagtan-aw nu lokasion endu virtual tour.',
    },
    tour: {
      modalTitle: 'Interaktibo a 360° Virtual Walkthrough',
      panHint: 'Guyoda su larawan kanu pagtan-aw sa intero a lugar o pilia su kwarto sa baba.',
      roomsLabel: 'Mga Espasyo nu Walay',
      materialsLabel: 'Mga Materyales',
      dimensionsLabel: 'Sukat',
      closeTour: 'Sarai su Tour',
      magnify: 'Padak-a su larawan',
      panLeft: 'Liko sa wala',
      panRight: 'Liko sa tuo',
    },
    schedule: {
      concierge: 'Serbisyo nu Pag-iskedyul',
      inPerson: 'Personal a Bisita',
      liveVirtual: 'Live a Virtual',
      preferredDate: 'Gusto a Petsa',
      notesLabel: 'Nota para sa Ahente',
      notesPlaceholder: 'Isulat su oras nu pag-abot o mga detalye a gusto nu tan-awon...',
      confirming: 'Gikumpirma...',
      confirmRequest: 'Kumpirmaa su Iskedyul',
      signInConfirm: 'Sumoled endu Kumpirmaa',
      defaultRequestMessage: 'Nangayo nu pribado a pagbisita.',
    },
    chat: {
      noThreadsTitle: 'Wara Pa Direktang Isturya',
      noThreadsDesc: 'Pindota su icon nu Mensahe sa bisan antuna walay kanu pakig-chat sa ahente.',
      inputPlaceholder: 'Isulat su mensahe sa ahente o kliyente...',
      send: 'Ipadala',
      advisorPrefix: 'Ahente',
    },
    notifications: {
      desktopActive: 'Aktibo su desktop push',
      inAppActive: 'Aktibo su pahibalo sa app',
      emptyState: 'Wara pa pahibalo. Su mga bag-o a mensahe endu iskedyul ay luma-was dini.',
    },
    analytics: {
      managedValue: 'Langon a Balor nu Portfolio',
      activeResidencesSuffix: 'aktibo a walay',
      liveLeads: 'Bilang nu mga Lead',
      realtimeInquiries: 'Mga pangutana sa Firestore karon',
      conversionRate: 'Porsyento nu Nakumpirma a Bisita',
      inquiriesToTours: 'Gikan sa pangutana padulong sa iskedyul',
      activeDialogues: 'Aktibo a Isturyahan',
      chatChannels: 'Chat nu kliyente endu ahente',
      trendSubtitle: '6-bulan a ulat nu mga pangutana endu nakumpirma a bisita',
      pipelineSubtitle: 'Pagbahin nu mga lead bawat yugto',
      inquiriesLabel: 'Mga Pangutana',
      scheduledToursLabel: 'Nakaiskedyul a Tour',
      leadsLabel: 'Mga Lead',
      stageNew: 'Bag-o',
      stageContacted: 'Nakontak',
      stageScheduled: 'Nakaiskedyul',
      stageClosed: 'Sarado',
    },
    dashboard: {
      workspaceAccount: 'Account sa Workspace',
      clientTab: 'Panel nu Kliyente',
      agentTab: 'Panel nu Ahente',
      adminTab: 'Admin & Analitika',
      chatTab: 'Direkta a Mensahe',
      notificationsTitle: 'Real-Time a Pahibalo',
      markAllRead: 'Markahi a nabasa langon',
      enableBrowserPush: 'I-on su Desktop Push',
      savedEstates: 'Mga Natago a Kabtangan',
      noSavedText: 'Wara pa natago a walay. I-bookmark su mga walay kanu pagsubay dini.',
      myInquiries: 'Mga Hiling sa Bisita endu Pangutana',
      noInquiriesText: 'Wara pa gipadala a hiling sa pagbisita.',
      noLeadsText: 'Wara pa gihatag a lead.',
      agentListings: 'Pinamamahalaan a Walay',
      leadPipeline: 'Lista nu mga Kliyente',
      createListing: 'Magbutang nu Bag-o a Walay',
      analyticsTitle: 'Analitika nu Benta endu Konbersyon',
      adminSubtitle: 'Real-time a sukod nu platform, pipeline nu lead, endu katungdanan',
      conversionTrend: 'Bulanan a Pangutana endu Bisita',
      pipelineByStage: 'Mga Lead bawat Yugto',
      userRolesTitle: 'Mga Gumagamit endu Katungdanan',
      syncPortfolio: 'I-publish su Portfolio sa Firestore',
      colResidence: 'Walay',
      colMode: 'Paagi',
      colDate: 'Petsa',
      colStatus: 'Kahimtang',
      colClient: 'Kliyente',
      colStage: 'Yugto',
      colLocation: 'Lokasyon',
      colPrice: 'Presyo',
      colActions: 'Aksyon',
      colMember: 'Miyembro',
      colEmail: 'Email',
      colLocale: 'Pinulongan',
      colRole: 'Katungdanan',
      publishFormTitle: 'Magbutang nu Bag-o a Kabtangan',
      phTitle: 'Ngalan nu Walay',
      phCity: 'Siyudad',
      phCountry: 'Nasod',
      phPrice: 'Presyo sa PHP (₱)',
      phSqft: 'Lapad (Sq Ft)',
      phBedrooms: 'Kwarto',
      phBathrooms: 'Banyo',
      phLat: 'Latitude',
      phLng: 'Longitude',
      phDescription: 'Deskripsyon nu arkitektura...',
      publishing: 'Ginapublish...',
      publishButton: 'I-publish sa Firestore',
      roleClient: 'Kliyente',
      roleAgent: 'Ahente',
      roleAdmin: 'Admin',
      photoLimestone: 'Larawan nu Limestone Estate',
      photoCliffside: 'Larawan nu Cliffside Villa',
      photoPenthouse: 'Larawan nu Penthouse Living',
      photoAlpine: 'Larawan nu Alpine Chalet',
      photoCoastal: 'Larawan nu Coastal Villa',
      photoCourtyard: 'Larawan nu Courtyard Townhouse',
      amenitiesLabel: 'Mga Amenidad nu Kabtangan (pilia taman sa 6)',
      amenitiesHint: 'Ipinapakita sa mga bibili su mga tampok endu apil sa walay.',
      amenityPresets: [
        'Pribado a Infinity Pool',
        '100% Backup Generator endu Solar',
        '24/7 Gated Security endu CCTV',
        'Show Kitchen endu Dirty Kitchen',
        'Malapad a Garahe may EV Charger',
        'Kwarto nu Drayber endu Katabang',
      ],
    },
    auth: {
      title: 'Pribado a Serrek nu Kliyente endu Ahente',
      subtitle: 'Mag-sign in gamit su Google kanu pagtago nu mga walay endu pakipag-istorya sa ahente.',
      googleButton: 'Padayon gamit su Google',
      emailNotice: 'Su beripikado a Google account ay may instant chat endu pagpa-iskedyul.',
      signedInAs: 'Naka-sign in bilang',
    },
    footer: {
      tagline: 'Nagpili nu mga marayao a arkitektura sa Davao, Cagayan de Oro, Metro Manila, Palawan, endu tibuok Pilipinas.',
      advisoryDesks: 'Mga Opisina sa Pilipinas',
      newsletterTitle: 'Pribado a Balita sa Merkado',
      newsletterDesc: 'Dawat nu eksklusibo a ulat sa mga kabtangan endu merkado.',
      newsletterPlaceholder: 'Isulat su email nu',
      subscribe: 'Mag-subscribe',
      subscribedSuccess: 'Nakumpirma. Naka-rehistro ka den sa newsletter.',
      subscriptionFailed: 'Napakyas su pag-subscribe.',
      rights: 'Aurelia Estates Philippines. Langon a karapatan ay protektado.',
    },
    toasts: {
      welcomeTitle: 'Malipayon a Pag-abot sa Aurelia Estates',
      welcomeBody: 'Malampusong nakasoled gamit su Google.',
      signedOutTitle: 'Nakaluyaw Den',
      signedOutBody: 'Nahuman den su imong sesyon.',
      removedSaved: 'Tinangtang sa Natago',
      residenceSaved: 'Natago su Walay',
      viewingConfirmed: 'Nakumpirma su Hiling sa Bisita',
      inquirySent: 'Napadala su Pangutana sa Ahente',
      viewingScheduled: 'Naiskedyul su Pagbisita',
      inquiryDelivered: 'Napadala su Pangutana',
      leadUpdated: 'Na-update su Lead',
      desktopPushTitle: 'Na-on su mga Pahibalo',
      desktopPushBody: 'Makadawat ka nu real-time a pahibalo para sa mensahe endu tour.',
      residencePublished: 'Napublish su Walay',
      residenceUpdated: 'Na-update su Walay',
      residenceRemoved: 'Tinangtang su Walay',
      residenceRemovedBody: 'Nabura su listing sa Firestore.',
      invalidEmail: 'Palihog isulat su husto a email address.',
    },
  },
};
