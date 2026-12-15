export interface WeddingTheme {
  deepBurgundy: string;
  velvetRed: string;
  darkCrimson: string;
  champagneGold: string;
  warmIvory: string;
  obsidianBlack: string;
  softRoseGold: string;
}

export interface EventDetail {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  dressCode: string;
  description: string;
  icon: 'ceremony' | 'reception';
}

export interface StoryMilestone {
  id: string;
  chapter: string;
  title: string;
  date: string;
  location: string;
  description: string;
  image: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  aspect: 'portrait' | 'landscape' | 'tall';
}

export interface WeddingConfig {
  brandSignature: string;
  theme: WeddingTheme;
  couple: {
    brideFirstName: string;
    brideLastName: string;
    brideFullName: string;
    brideTitle: string;
    brideBio: string;
    groomFirstName: string;
    groomLastName: string;
    groomFullName: string;
    groomTitle: string;
    groomBio: string;
    monogram: string;
    hashtag: string;
  };
  assets: {
    velvetBackdrop: string;
    velvetCurtain: string;
    silkBackdrop: string;
    spotlightCouple: string;
    coupleEditorial: string;
    venueImage: string;
    flatlayImage: string;
    ballroomImage: string;
    loungeImage: string;
    proposalImage: string;
  };
  intro: {
    lineOne: string;
    lineTwo: string;
    skipLabel: string;
  };
  cover: {
    topWhisper: string;
    eyebrow: string;
    subEyebrow: string;
    interactionPrompt: string;
    fallbackActionLabel: string;
  };
  curtainReveal: {
    familyLine: string;
    invitationLine: string;
    dateLabel: string;
    locationLabel: string;
    scrollCue: string;
  };
  coupleSection: {
    eyebrow: string;
    heading: string;
    quote: string;
  };
  events: EventDetail[];
  countdown: {
    eyebrow: string;
    heading: string;
    targetIsoDate: string;
    completedHeadline: string;
    completedSubtext: string;
  };
  story: {
    eyebrow: string;
    heading: string;
    subheading: string;
    milestones: StoryMilestone[];
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subheading: string;
    photos: GalleryPhoto[];
  };
  venue: {
    eyebrow: string;
    heading: string;
    name: string;
    address: string;
    cityCountry: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    googleMapsUrl: string;
    embedMapUrl: string;
    description: string;
    conciergeNote: string;
  };
  rsvp: {
    eyebrow: string;
    heading: string;
    subheading: string;
    deadline: string;
    /**
     * Set to your live API endpoint (e.g. '/api/rsvp.php' or 'https://yourdomain.com/api/rsvp.php').
     * Leave empty ('') or configure VITE_RSVP_ENDPOINT to toggle Demo Mode automatically.
     */
    endpoint: string;
    maxGuests: number;
    dietaryOptions: string[];
  };
  closing: {
    headline: string;
    subtext: string;
    signOff: string;
    replayLabel: string;
  };
  audio: {
    /** Optional URL to an MP3/WAV track. Defaults to included ambient romantic piece. */
    src: string;
    title: string;
    enabled: boolean;
  };
}

const configuredEndpoint =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_RSVP_ENDPOINT
    ? String(import.meta.env.VITE_RSVP_ENDPOINT)
    : '';

export const weddingConfig: WeddingConfig = {
  brandSignature: 'VERSAVINCI ATELIER',
  theme: {
    deepBurgundy: '#45070F',
    velvetRed: '#790E1C',
    darkCrimson: '#A20D25',
    champagneGold: '#D6B77A',
    warmIvory: '#F5EBDD',
    obsidianBlack: '#100C0C',
    softRoseGold: '#C58F83',
  },
  couple: {
    brideFirstName: 'Aurelia',
    brideLastName: 'Vance',
    brideFullName: 'Aurelia Vance',
    brideTitle: 'The Bride',
    brideBio:
      'Daughter of Helena & Arthur Vance. Drawn to candlelit architecture, classical strings, and timeless quiet evenings.',
    groomFirstName: 'Sebastian',
    groomLastName: 'Laurent',
    groomFullName: 'Sebastian Laurent',
    groomTitle: 'The Groom',
    groomBio:
      'Son of Camille & Henri Laurent. Collector of vintage cinema, midnight espresso, and every mile traveled beside Aurelia.',
    monogram: 'A & S',
    hashtag: '#AureliaAndSebastian',
  },
  assets: {
    velvetBackdrop: '/images/velvet-backdrop.jpg',
    velvetCurtain: '/images/velvet-curtain.jpg',
    silkBackdrop: '/images/silk-backdrop.jpg',
    spotlightCouple: '/images/couple-spotlight.jpg',
    coupleEditorial: '/images/couple-editorial.jpg',
    venueImage: '/images/venue-palazzo.jpg',
    flatlayImage: '/images/gallery-flatlay.jpg',
    ballroomImage: '/images/gallery-ballroom.jpg',
    loungeImage: '/images/story-lounge.jpg',
    proposalImage: '/images/story-proposal.jpg',
  },
  intro: {
    lineOne: 'Some moments are meant to be remembered forever.',
    lineTwo: 'Some invitations are meant to be experienced.',
    skipLabel: 'Skip Intro',
  },
  cover: {
    topWhisper: 'An invitation is hiding beneath the shimmer',
    eyebrow: 'YOU ARE CORDIALLY INVITED',
    subEyebrow: 'TO CELEBRATE THE WEDDING OF',
    interactionPrompt: 'Touch the glitter to discover our invitation.',
    fallbackActionLabel: 'Reveal Invitation',
  },
  curtainReveal: {
    familyLine: 'Together with their families',
    invitationLine: 'We invite you to celebrate the beginning of our forever.',
    dateLabel: '12 · 06 · 2027',
    locationLabel: 'Villa Aurelia · Lake Como, Italy',
    scrollCue: 'Scroll to unfold our story',
  },
  coupleSection: {
    eyebrow: 'THE COUPLE',
    heading: 'Two Souls, One Timeless Vow',
    quote: 'In every quiet room and crowded city, my heart has always known where to find you.',
  },
  events: [
    {
      id: 'ceremony',
      title: 'Wedding Ceremony',
      subtitle: 'Sacred Vows Under Glass & Starlight',
      date: 'Saturday, June 12, 2027',
      time: '4:30 PM — Promptly',
      venue: 'The Glass Conservatory at Villa Aurelia',
      address: 'Via Regina 42, 22012 Cernobbio, Lake Como, Italy',
      dressCode: 'Black Tie · Deep Burgundy, Obsidian & Champagne',
      description:
        'Guests are invited to arrive thirty minutes prior for a welcome glass of vintage Franciacorta before the processional begins.',
      icon: 'ceremony',
    },
    {
      id: 'reception',
      title: 'Grand Reception',
      subtitle: 'Candlelit Dinner & Midnight Ballroom',
      date: 'Saturday, June 12, 2027',
      time: '7:00 PM — Until Late',
      venue: 'The Royal Salone & Terrace, Villa Aurelia',
      address: 'Via Regina 42, 22012 Cernobbio, Lake Como, Italy',
      dressCode: 'Evening Formal · Midnight Glamour',
      description:
        'An evening of five-course Italian gastronomy, live chamber orchestra, and dancing beneath crystal chandeliers.',
      icon: 'reception',
    },
  ],
  countdown: {
    eyebrow: 'THE COUNTDOWN',
    heading: 'Until We Say Forever',
    targetIsoDate: '2027-06-12T16:30:00+02:00',
    completedHeadline: 'Today Is Forever',
    completedSubtext: 'Our wedding celebration has begun — thank you for sharing in our joy.',
  },
  story: {
    eyebrow: 'OUR STORY',
    heading: 'Chapters Written in Gold',
    subheading: 'Every glance, every journey, and every quiet promise that brought us to this evening.',
    milestones: [
      {
        id: 'first-meeting',
        chapter: 'Chapter I',
        title: 'The First Meeting',
        date: 'October 14, 2021',
        location: 'Milan, Italy',
        description:
          'An unexpected rainstorm pushed us both beneath the portico of Palazzo Brera, turning a five-minute shelter into an unforgettable evening.',
        image: '/images/story-lounge.jpg',
      },
      {
        id: 'first-conversation',
        chapter: 'Chapter II',
        title: 'The First Conversation',
        date: 'November 02, 2021',
        location: 'Via Solferino',
        description:
          'Over two crystal coupes and flickering candlelight, hours dissolved effortlessly into midnight as we realized we never wanted the evening to end.',
        image: '/images/gallery-flatlay.jpg',
      },
      {
        id: 'beginning-forever',
        chapter: 'Chapter III',
        title: 'The Beginning of Forever',
        date: 'May 19, 2023',
        location: 'Paris, France',
        description:
          'Sharing our first home and weaving two lives into one rhythm of Sunday mornings, handwritten notes, and shared horizons.',
        image: '/images/couple-editorial.jpg',
      },
      {
        id: 'the-proposal',
        chapter: 'Chapter IV',
        title: 'The Proposal',
        date: 'September 21, 2025',
        location: 'Ravello, Amalfi Coast',
        description:
          'As twilight painted the Mediterranean in deep crimson and gold, Sebastian knelt beside a sea of ivory roses and asked the simplest, greatest question.',
        image: '/images/story-proposal.jpg',
      },
      {
        id: 'wedding-day',
        chapter: 'Chapter V',
        title: 'The Wedding Day',
        date: 'June 12, 2027',
        location: 'Villa Aurelia, Lake Como',
        description:
          'Surrounded by everyone we hold dear, we step beneath the spotlight to begin our forever as husband and wife.',
        image: '/images/venue-palazzo.jpg',
      },
    ],
  },
  gallery: {
    eyebrow: 'EDITORIAL GALLERY',
    heading: 'Moments Captured in Velvet Light',
    subheading: 'A curated visual prelude to our celebration.',
    photos: [
      {
        id: 'g-1',
        src: '/images/couple-spotlight.jpg',
        alt: 'Aurelia and Sebastian beneath the spotlight',
        caption: 'Beneath the Spotlight · Studio Portrait',
        category: 'Portraits',
        aspect: 'tall',
      },
      {
        id: 'g-2',
        src: '/images/couple-editorial.jpg',
        alt: 'Intimate palazzo gallery embrace',
        caption: 'Palazzo Chiaroscuro · Milan',
        category: 'Editorial',
        aspect: 'portrait',
      },
      {
        id: 'g-3',
        src: '/images/gallery-flatlay.jpg',
        alt: 'Heirloom diamond rings and crimson roses on burgundy velvet',
        caption: 'Heirlooms & Crimson Petals',
        category: 'Details',
        aspect: 'portrait',
      },
      {
        id: 'g-4',
        src: '/images/story-proposal.jpg',
        alt: 'Twilight proposal terrace overlooking coastal lights',
        caption: 'Twilight in Ravello',
        category: 'Engagement',
        aspect: 'landscape',
      },
      {
        id: 'g-5',
        src: '/images/gallery-ballroom.jpg',
        alt: 'First dance under crystal chandeliers',
        caption: 'Candlelit Waltz · The Grand Salone',
        category: 'Celebration',
        aspect: 'tall',
      },
      {
        id: 'g-6',
        src: '/images/venue-palazzo.jpg',
        alt: 'Villa Aurelia conservatory at dusk',
        caption: 'Villa Aurelia at Dusk',
        category: 'The Estate',
        aspect: 'landscape',
      },
    ],
  },
  venue: {
    eyebrow: 'THE DESTINATION',
    heading: 'Location & Sanctuary',
    name: 'Villa Aurelia Conservatory & Estate',
    address: 'Via Regina 42, 22012 Cernobbio CO',
    cityCountry: 'Lake Como, Italy',
    coordinates: {
      lat: 45.8406,
      lng: 9.0764,
    },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=45.8406,9.0764',
    embedMapUrl: 'https://maps.google.com/maps?q=45.8406,9.0764&z=15&output=embed',
    description:
      'Set along the western shore of Lake Como, Villa Aurelia pairs sixteenth-century limestone terraces with a candlelit wrought-iron conservatory overlooking the water.',
    conciergeNote:
      'Private boat transfers depart Villa d’Este pier at 3:45 PM. Dedicated valet service is available at the main estate gates.',
  },
  rsvp: {
    eyebrow: 'KINDLY REPLY',
    heading: 'Reserve Your Place at Our Table',
    subheading: 'We would be deeply honoured to celebrate this unforgettable evening with you.',
    deadline: 'Kindly respond by April 30, 2027',
    endpoint: configuredEndpoint,
    maxGuests: 6,
    dietaryOptions: [
      'No Restrictions',
      'Vegetarian',
      'Vegan',
      'Gluten-Free',
      'Dairy-Free',
      'Nut Allergy',
      'Halal / Kosher (Specify in Notes)',
    ],
  },
  closing: {
    headline: 'Two hearts. One beautiful journey. Forever begins here.',
    subtext: 'We can’t wait to celebrate with you.',
    signOff: 'WITH LOVE,',
    replayLabel: 'Replay Experience',
  },
  audio: {
    src: '/audio/ambient-romance.wav',
    title: 'Nocturne in Champagne',
    enabled: true,
  },
};
