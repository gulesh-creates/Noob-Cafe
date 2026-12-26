export interface CafeReview {
  id: string;
  author: string;
  rating: number;
  timeAgo: string;
  text: string;
  scores: {
    food: number;
    service: number;
    atmosphere: number;
  };
}

export interface VibeZone {
  id: 'anime' | 'supercar' | 'marvel' | 'aesthetic';
  name: string;
  shortTitle: string;
  headline: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  accentColor: string;
  bestFor: string;
}

export const CAFE_INFO = {
  name: 'Noob Cafe',
  cityTitle: 'Noob Cafe Dongargaon',
  handle: '@noob.cafe',
  instagramUrl: 'https://www.instagram.com/noob.cafe/',
  founderHandle: '@sohendr_',
  phoneDisplay: '+91 80852 26486',
  phoneRaw: '8085226486',
  whatsappNumber: '918085226486',
  addressShort: 'Shani Mandir Road, near Lalli Traders',
  addressFull:
    'Dongargaon Rd, nearby Lalli Traders, near Shani Mandir, Dongargaon, Chhattisgarh 491661',
  plusCode: 'XR9X+H2 Dongargaon, Chhattisgarh',
  productionUrl: 'https://noob-cafe-dongargaon.vercel.app',
  productionMenuUrl: 'https://noob-cafe-dongargaon.vercel.app/menu',
  googleMapsUrl: 'https://maps.app.goo.gl/Pqm33Wso6QM5oKCU6?g_st=aw',
  googleReviewUrl: 'https://share.google/9uqPKJCtk99ee1p0h',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3725.5910571364066!2d80.8475014!3d20.9689316!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2957e30516ad2b%3A0x4617acaa0f9923d7!2sNoob%20Cafe!5e0!3m2!1sen!2sin!4v1798285483175!5m2!1sen!2sin',
  hoursDisplay: '11:00 AM – 10:00 PM',
  openHour24: 11,
  closeHour24: 22,
  parcelCharge: 10,
  extraCheeseCharge: 20,
  prepTimeText: '15–20 min',
  studentDiscountLabel: '10–15% OFF',
  rating: 5.0,
  reviewCount: 2,
  taglines: {
    banner: 'CHAY. CHAT. CHILL.',
    cup: 'Ek Cup Khushi',
    bio: "Don't Compare The Price, Compare The Quality",
    menuTop: 'Good Food, Better Mood',
    menuFooter: 'Come for Food, Stay for Vibes',
    counter: 'This Is Our Happy Place',
  },
} as const;

export const VERIFIED_REVIEWS: CafeReview[] = [
  {
    id: 'mayank',
    author: 'Mayank Kurre',
    rating: 5,
    timeAgo: 'Verified Google Review',
    text: "Good place to hangout and best place for foodie's",
    scores: { food: 5, service: 5, atmosphere: 5 },
  },
  {
    id: 'tripti',
    author: 'Tripti Thakur',
    rating: 5,
    timeAgo: 'Verified Google Review',
    text: 'One of the friendliest café in Dongargaon!',
    scores: { food: 5, service: 5, atmosphere: 5 },
  },
];

export const VIBE_ZONES: VibeZone[] = [
  {
    id: 'anime',
    name: 'Anime & Manga Wall',
    shortTitle: 'Anime Wall',
    headline: 'Monochrome manga panels meet full-color shonen legends',
    description:
      'Pull up a yellow or royal-blue chair right under our hand-curated black-and-white manga collage featuring Naruto, Ultra Instinct Goku, Luffy, Death Note, Jujutsu Kaisen, Demon Slayer, One-Punch Man, and Haikyu!!',
    highlights: [
      'Naruto, Goku & Luffy centerpiece collage',
      'Jujutsu Kaisen, Demon Slayer & Death Note prints',
      'Warm amber ceiling LED glow after sunset',
      'Rustic tree-stump stools & green ivy trellis',
    ],
    image: '/images/zone-anime-wall.jpg',
    imageAlt:
      'Noob Cafe evening corner with black-and-white manga panel collage, colorful anime posters, wood paneling, and yellow and blue chairs',
    accentColor: '#C81D2E',
    bestFor: 'After-class anime debates & Maggi sessions',
  },
  {
    id: 'supercar',
    name: 'Supercar & Motorsport Corner',
    shortTitle: 'Supercar Wall',
    headline: 'Track weapons on the wall, hot chai on the table',
    description:
      'Built for gearheads who love talking lap times over Cold Coffee and Fire Fries. Surrounded by framed motorsport art, mini RC truck table props, and cozy warm tungsten lamps.',
    highlights: [
      'Porsche 911 GT3 R & Lamborghini Temerario art',
      'Bugatti Chiron, Supra, Mustang & Pagani frames',
      'Miniature red RC monster truck table centerpiece',
      'Great angle for evening table flat-lays',
    ],
    image: '/images/zone-supercar-wall.jpg',
    imageAlt:
      'Noob Cafe supercar poster wall above dark wooden paneling with roses and miniature red RC truck on wooden table',
    accentColor: '#F6C51E',
    bestFor: 'Car-enthusiast squads & chilled mocktail catch-ups',
  },
  {
    id: 'marvel',
    name: 'Marvel & Pop-Culture Frame',
    shortTitle: 'Marvel Corner',
    headline: 'Comic-book energy woven into the hangout space',
    description:
      'Bold comic prints of Deadpool, Spider-Man, Black Panther, Thor, and Loki brighten the cream walls above rich dark-wood paneling, turning every corner into a backdrop worth posting.',
    highlights: [
      'Deadpool, Spider-Man & Black Panther posters',
      'Thor & Loki comic artwork panels',
      'Warm dark wood lower paneling',
      'Casual 4-seater tables for college groups',
    ],
    image: '/images/zone-anime-wall.jpg',
    imageAlt:
      'Pop-culture poster wall inside Noob Cafe Dongargaon with friends hanging out under warm lights',
    accentColor: '#2155CD',
    bestFor: 'Group pizzas, Twisty Noob & evening reels',
  },
  {
    id: 'aesthetic',
    name: 'Heart Mirror & Fairy-Light Patio',
    shortTitle: 'Selfie & Patio',
    headline: 'Warm golden string lights and our signature mirror spot',
    description:
      'Step up to the shell-and-pearl-framed heart mirror, check the wooden "Be Positive / Dream Big" ivy trellis, or sit by the glowing fairy-light entrance facing Shani Mandir Road.',
    highlights: [
      'Pearl-framed heart selfie mirror',
      'Diagonal wooden ivy & floral wall trellis',
      'Glowing fairy lights along Dongargaon Road',
      '"This Is Our Happy Place" counter vibe',
    ],
    image: '/images/hero-table-spread.jpg',
    imageAlt:
      'Evening table spread at Noob Cafe with steaming masala chai, grilled sandwich, and Maggi under warm fairy lights',
    accentColor: '#E89B3C',
    bestFor: 'Golden-hour chai dates & mirror selfies',
  },
];

export const INSTAGRAM_MOMENTS = [
  {
    id: 'ig-1',
    caption: 'Aaj thand bahut h — garma-garam Dudh Wali Chai aur Paneer Cheese Maggie ka time hai.',
    tag: 'Winter Evening Vibe',
    image: '/images/hero-table-spread.jpg',
  },
  {
    id: 'ig-2',
    caption: '10–15% discount for students. College ID lao, dosto ke saath chill karo.',
    tag: 'Student Squad Offer',
    image: '/images/zone-anime-wall.jpg',
  },
  {
    id: 'ig-3',
    caption: 'Porsche, Lambo, Maggi aur Cold Coffee — Shani Mandir Road ka apna hangout adda.',
    tag: 'Supercar Corner',
    image: '/images/zone-supercar-wall.jpg',
  },
];

/** Returns live Open/Closed status based on Indian Standard Time (UTC+5:30). */
export function getCafeOpenStatus(now: Date = new Date()): {
  isOpen: boolean;
  label: string;
  detail: string;
} {
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utcMs + 5.5 * 3600000);
  const hour = ist.getHours();
  const minute = ist.getMinutes();
  const currentDecimal = hour + minute / 60;

  const isOpen =
    currentDecimal >= CAFE_INFO.openHour24 &&
    currentDecimal < CAFE_INFO.closeHour24;

  if (isOpen) {
    return {
      isOpen: true,
      label: 'Open Now',
      detail: 'Serving till 10:00 PM',
    };
  }

  return {
    isOpen: false,
    label: 'Opens at 11 AM',
    detail: 'Daily 11:00 AM – 10:00 PM',
  };
}
