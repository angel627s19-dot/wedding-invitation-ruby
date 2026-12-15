export interface ProgrammeEvent {
  id: string;
  time: string;
  title: string;
  description: string;
  icon: 'welcome' | 'ceremony' | 'dinner' | 'celebration';
}

export interface DressCodeFabric {
  id: string;
  name: string;
  subtitle: string;
  image: string;
}

export interface DressPaletteSwatch {
  id: string;
  name: string;
  hex: string;
}

export interface WishCardItem {
  id: string;
  title: string;
  description: string;
  icon: 'gifts' | 'children' | 'photos' | 'contact';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface WeddingDataConfig {
  brandCredit: string;
  theme: {
    rubyRed: string;
    deepBurgundy: string;
    bordeaux: string;
    velvetWine: string;
    champagneGold: string;
    warmIvory: string;
    midnightBlack: string;
    softRose: string;
  };
  couple: {
    brideFirstName: string;
    brideLastName: string;
    brideInitial: string;
    groomFirstName: string;
    groomLastName: string;
    groomInitial: string;
    initialsDisplay: string;
    hashtag: string;
  };
  wedding: {
    isoStartDateTime: string;
    isoEndDateTime: string;
    displayDate: string;
    displayDateNumerals: string;
    dayOfWeek: string;
    monthYear: string;
    dayNumber: number;
    welcomeTime: string;
    ceremonyTime: string;
    receptionTime: string;
    calendarSummary: string;
    calendarDescription: string;
  };
  assets: {
    rubyGlitter: string;
    velvetBackdrop: string;
    velvetCurtain: string;
    stageCurtain: string;
    silkBackdrop: string;
    rubySequins: string;
    champagneSatin: string;
    pearlSilk: string;
    embossPearl: string;
    laceTrim: string;
    bordeauxEnvelope: string;
    pearlPin: string;
    pearlStrand: string;
    candlelightTable: string;
    invitationStationery: string;
    venueImage: string;
    coupleSpotlight: string;
    coupleEditorial: string;
  };
  screen01Glitter: {
    topPrompt: string;
    bottomHeadline: string;
    bottomSubtext: string;
    micButtonLabel: string;
    micExplainTitle: string;
    micExplainBody: string;
    micBlowPrompt: string;
    fallbackLabel: string;
  };
  screen02Reveal: {
    familyLine: string;
    inviteLine: string;
    venueShort: string;
    scrollPrompt: string;
  };
  screen03Message: {
    heading: string;
    body: string;
  };
  screen04Book: {
    heading: string;
    subheading: string;
    calendarButtonLabel: string;
  };
  screen05Evening: {
    heading: string;
    subheading: string;
    events: ProgrammeEvent[];
  };
  screen06Venue: {
    heading: string;
    venueName: string;
    address: string;
    description: string;
    googleMapsUrl: string;
    embedMapUrl: string;
    coordinates: { lat: number; lng: number };
    travel: {
      byCarTitle: string;
      byCarText: string;
      stayTitle: string;
      stayText: string;
    };
  };
  screen07DressCode: {
    heading: string;
    subheading: string;
    fabrics: DressCodeFabric[];
    paletteLabel: string;
    palette: DressPaletteSwatch[];
  };
  screen08Wishes: {
    heading: string;
    items: WishCardItem[];
    faqHeading: string;
    faqs: FaqItem[];
  };
  screen09Rsvp: {
    heading: string;
    subheading: string;
    deadline: string;
    /**
     * Base URL for PHP API (e.g. '/backend/api' or 'https://yourdomain.com/backend/api').
     * Leave empty ('') or configure VITE_RSVP_API_BASE to toggle Demo Mode automatically.
     */
    apiBaseUrl: string;
    maxGuests: number;
    mealOptions: string[];
    drinkOptions: string[];
    momentOptions: Array<{ id: string; label: string; time: string }>;
  };
  screen10Countdown: {
    heading: string;
    completedMessage: string;
  };
  screen11Closing: {
    signOff: string;
    finalMessage: string;
    replayLabel: string;
  };
  audio: {
    src: string;
    title: string;
    enabled: boolean;
  };
}

const configuredApiBase =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_RSVP_API_BASE
    ? String(import.meta.env.VITE_RSVP_API_BASE).replace(/\/$/, '')
    : '';

export const weddingData: WeddingDataConfig = {
  brandCredit: 'THE RUBY HOUR EDITION · VERSAVINCI',
  theme: {
    rubyRed: '#9E102B',
    deepBurgundy: '#500817',
    bordeaux: '#681326',
    velvetWine: '#321018',
    champagneGold: '#D6B779',
    warmIvory: '#F7F0E8',
    midnightBlack: '#120D10',
    softRose: '#C99491',
  },
  couple: {
    brideFirstName: 'Aurelia',
    brideLastName: 'Vance',
    brideInitial: 'A',
    groomFirstName: 'Sebastian',
    groomLastName: 'Laurent',
    groomInitial: 'S',
    initialsDisplay: 'A & S',
    hashtag: '#TheRubyHourAS',
  },
  wedding: {
    isoStartDateTime: '2027-06-12T16:00:00+02:00',
    isoEndDateTime: '2027-06-13T01:30:00+02:00',
    displayDate: 'Saturday, June 12, 2027',
    displayDateNumerals: '12 · 06 · 2027',
    dayOfWeek: 'Saturday',
    monthYear: 'June 2027',
    dayNumber: 12,
    welcomeTime: '04:00 PM',
    ceremonyTime: '05:30 PM',
    receptionTime: '07:30 PM',
    calendarSummary: 'Wedding of Aurelia & Sebastian',
    calendarDescription:
      'Welcome drinks at 4:00 PM, Ceremony at 5:30 PM, Candlelit Dinner & Celebration at Villa Aurelia, Lake Como.',
  },
  assets: {
    rubyGlitter: '/images/film-ruby-first.jpg',
    velvetBackdrop: '/images/velvet.jpg',
    velvetCurtain: '/images/velvet-curtain.jpg',
    stageCurtain: '/images/stage.jpg',
    silkBackdrop: '/images/silk.jpg',
    rubySequins: '/images/ruby-sequins.png',
    champagneSatin: '/images/champagne-satin.png',
    pearlSilk: '/images/pearl-silk.png',
    embossPearl: '/images/emboss.jpg',
    laceTrim: '/images/lace-trim.webp',
    bordeauxEnvelope: '/images/envelope-bordeaux.webp',
    pearlPin: '/images/pearl-pin.webp',
    pearlStrand: '/images/pearls-strand.webp',
    candlelightTable: '/images/story-lounge.jpg',
    invitationStationery: '/images/gallery-flatlay.jpg',
    venueImage: '/images/table-red.jpg',
    coupleSpotlight: '/images/couple-spotlight.jpg',
    coupleEditorial: '/images/couple-editorial.jpg',
  },
  screen01Glitter: {
    topPrompt: 'An invitation is hiding under the glitter',
    bottomHeadline: 'Blow on the glitter',
    bottomSubtext: 'or simply tap & brush across the ruby shimmer',
    micButtonLabel: 'Tap here, then blow',
    micExplainTitle: 'Enable Blow-to-Reveal',
    micExplainBody:
      'Grant temporary microphone access so a gentle breath scatters the ruby glitter. Audio is analyzed locally in your browser and never recorded.',
    micBlowPrompt: 'One gentle breath is enough…',
    fallbackLabel: 'Tap to reveal',
  },
  screen02Reveal: {
    familyLine: 'TOGETHER WITH THEIR FAMILIES',
    inviteLine: 'invite you to celebrate their wedding',
    venueShort: 'Villa Aurelia · Lake Como, Italy',
    scrollPrompt: 'Scroll to turn the pages',
  },
  screen03Message: {
    heading: 'Dear family and friends',
    body: 'We would love to celebrate this special day with you — surrounded by candlelight, music, and everyone who holds a piece of our story.',
  },
  screen04Book: {
    heading: 'SAVE THE DATE',
    subheading: 'Turn the pages to our day',
    calendarButtonLabel: 'Add to my calendar',
  },
  screen05Evening: {
    heading: 'THE EVENING',
    subheading: 'How the night will unfold',
    events: [
      {
        id: 'welcome',
        time: '04:00 PM',
        title: 'Welcome',
        description: 'Meet your hosts and fellow guests over chilled Franciacorta on the limestone terrace.',
        icon: 'welcome',
      },
      {
        id: 'ceremony',
        time: '05:30 PM',
        title: 'Wedding Ceremony',
        description: 'Celebrate the beginning of forever beneath the candlelit glass conservatory.',
        icon: 'ceremony',
      },
      {
        id: 'dinner',
        time: '07:30 PM',
        title: 'Dinner',
        description: 'An evening together with five curated Italian courses and chamber strings.',
        icon: 'dinner',
      },
      {
        id: 'celebration',
        time: '09:00 PM',
        title: 'Celebration',
        description: 'Music, dancing beneath crystal chandeliers, and midnight memories.',
        icon: 'celebration',
      },
    ],
  },
  screen06Venue: {
    heading: 'WHERE',
    venueName: 'Villa Aurelia Conservatory & Estate',
    address: 'Via Regina 42, 22012 Cernobbio, Lake Como, Italy',
    description:
      'Perched above the western shoreline of Lake Como, Villa Aurelia pairs historic crimson-draped salons with a glass conservatory glowing under evening candlelight.',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=45.8406,9.0764',
    embedMapUrl: 'https://maps.google.com/maps?q=45.8406,9.0764&z=15&output=embed',
    coordinates: { lat: 45.8406, lng: 9.0764 },
    travel: {
      byCarTitle: 'By car',
      byCarText:
        'Complimentary valet parking is available at the main estate entrance from 3:30 PM onward.',
      stayTitle: 'Stay',
      stayText:
        'Preferred suites are reserved under “Vance–Laurent” at Grand Hotel Villa d’Este and Palace Hotel Como.',
    },
  },
  screen07DressCode: {
    heading: 'DRESS CODE',
    subheading: 'Evening attire',
    fabrics: [
      {
        id: 'satin',
        name: 'SATIN',
        subtitle: 'Liquid champagne & ivory sheen',
        image: '/images/champagne-satin.png',
      },
      {
        id: 'velvet',
        name: 'VELVET',
        subtitle: 'Deep crimson & burgundy drape',
        image: '/images/velvet-backdrop.jpg',
      },
      {
        id: 'sequins',
        name: 'SEQUINS',
        subtitle: 'Catchlight ruby shimmer',
        image: '/images/ruby-sequins.png',
      },
      {
        id: 'pearls',
        name: 'PEARLS',
        subtitle: 'Ivory silk & heirloom luminescence',
        image: '/images/pearl-silk.png',
      },
    ],
    paletteLabel: 'Permitted Evening Palette',
    palette: [
      { id: 'midnight', name: 'Midnight', hex: '#120D10' },
      { id: 'bordeaux', name: 'Bordeaux', hex: '#681326' },
      { id: 'ruby', name: 'Ruby', hex: '#9E102B' },
      { id: 'champagne', name: 'Champagne', hex: '#D6B779' },
      { id: 'blush', name: 'Blush', hex: '#C99491' },
    ],
  },
  screen08Wishes: {
    heading: 'A FEW WISHES',
    items: [
      {
        id: 'gifts',
        title: 'Gifts',
        description: 'Your presence is the best gift.',
        icon: 'gifts',
      },
      {
        id: 'children',
        title: 'Children',
        description: 'Please contact your host about bringing children.',
        icon: 'children',
      },
      {
        id: 'photos',
        title: 'Photos',
        description: 'Photographs are welcome.',
        icon: 'photos',
      },
      {
        id: 'contact',
        title: 'Contact',
        description: 'Concierge & Host Desk · +39 031 555 0194 · rsvp@aurelia-sebastian.example',
        icon: 'contact',
      },
    ],
    faqHeading: 'Questions',
    faqs: [
      {
        id: 'faq-where',
        question: 'Where is the event held and when should we arrive?',
        answer:
          'All celebrations take place at Villa Aurelia, Lake Como. Gates open at 3:30 PM ahead of welcome drinks at 4:00 PM.',
      },
      {
        id: 'faq-attire',
        question: 'Is there a strict colour requirement?',
        answer:
          'Black tie or formal eveningwear in Midnight, Bordeaux, Ruby, Champagne, or Blush tones is warmly encouraged.',
      },
    ],
  },
  screen09Rsvp: {
    heading: 'WILL YOU JOIN US?',
    subheading: 'Please let us know if you can celebrate with us.',
    deadline: 'Kindly reply by April 30, 2027',
    apiBaseUrl: configuredApiBase,
    maxGuests: 6,
    mealOptions: [
      'Herb-Crusted Sea Bass & Saffron Velouté',
      'Braised Piedmontese Beef Tenderloin',
      'Truffle Wild Mushroom Risotto (Vegetarian)',
      'Roasted Aubergine & Fig Mille-Feuille (Vegan)',
    ],
    drinkOptions: [
      'Vintage Franciacorta & Champagne',
      'Barolo & Bordeaux Reserve Reds',
      'Signature Ruby Negroni Cocktail',
      'Botanical Zero-Proof Aperitif',
    ],
    momentOptions: [
      { id: 'welcome', label: 'Welcome', time: '04:00 PM' },
      { id: 'ceremony', label: 'Ceremony', time: '05:30 PM' },
      { id: 'dinner', label: 'Dinner', time: '07:30 PM' },
      { id: 'reception', label: 'Reception', time: '09:00 PM' },
    ],
  },
  screen10Countdown: {
    heading: 'UNTIL WE MEET',
    completedMessage: 'Today we celebrate forever.',
  },
  screen11Closing: {
    signOff: 'With love,',
    finalMessage: 'We cannot wait to celebrate with you.',
    replayLabel: 'Replay The Ruby Hour',
  },
  audio: {
    src: '/audio/wedding-theme.mp3',
    title: 'Wedding Theme',
    enabled: true,
  },
};
