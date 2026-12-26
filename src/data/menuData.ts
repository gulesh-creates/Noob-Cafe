export type MenuCategoryId =
  | 'drinks'
  | 'mocktails'
  | 'maggie'
  | 'sandwiches'
  | 'snacks'
  | 'pasta'
  | 'noodles'
  | 'pizza'
  | 'sweet-corn';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
}

export interface MenuItem {
  id: string;
  name: string;
  subtitle: string;
  category: MenuCategoryId;
  price: number;
  image: string;
  bestseller?: boolean;
  cheeseEligible?: boolean;
  badge?: string;
}

export interface MoodCombo {
  id: string;
  name: string;
  vibeNote: string;
  itemIds: string[];
  totalPrice: number;
  serves: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'drinks',
    label: 'Drinks & Coffee',
    shortLabel: 'Chai & Coffee',
    tagline: 'From ₹15 kadak chai to chilled Cold Coffee shots',
  },
  {
    id: 'mocktails',
    label: 'Mocktails',
    shortLabel: 'Mocktails',
    tagline: 'Six chilled coolers — every glass flat ₹70',
  },
  {
    id: 'maggie',
    label: 'Maggie',
    shortLabel: 'Maggie',
    tagline: 'Hot, masaledar & loaded the way Dongargaon loves it',
  },
  {
    id: 'sandwiches',
    label: 'Sandwiches',
    shortLabel: 'Sandwiches',
    tagline: 'Golden-grilled, crisp outside, cheesy inside',
  },
  {
    id: 'snacks',
    label: 'Snacks & Potato',
    shortLabel: 'Fries & Snacks',
    tagline: 'Twisty spiral potatoes, spicy peri-peri & crispy wedges',
  },
  {
    id: 'pizza',
    label: 'Pizza',
    shortLabel: 'Pizza',
    tagline: 'Freshly baked pocket-friendly pizzas starting at ₹99',
  },
  {
    id: 'pasta',
    label: 'Pasta',
    shortLabel: 'Pasta',
    tagline: 'Creamy saucy fusilli & penne bowls',
  },
  {
    id: 'noodles',
    label: 'Hakka Noodles',
    shortLabel: 'Noodles',
    tagline: 'Wok-tossed desi street-style veg noodles',
  },
  {
    id: 'sweet-corn',
    label: 'Sweet Corn',
    shortLabel: 'Sweet Corn',
    tagline: 'Warm buttered sweet corn cup',
  },
];

const RAW_MENU_ITEMS: Omit<MenuItem, 'image'>[] = [
  // Drinks & Coffee
  {
    id: 'dudh-wali-chai',
    name: 'Dudh Wali Chai',
    subtitle: 'Signature Desi Chai',
    category: 'drinks',
    price: 15,
    bestseller: true,
    badge: 'Ek Cup Khushi',
  },
  {
    id: 'black-coffee',
    name: 'Black Coffee',
    subtitle: 'Pure Shot',
    category: 'drinks',
    price: 15,
  },
  {
    id: 'hot-coffee',
    name: 'Hot Coffee',
    subtitle: 'Brew Buddy',
    category: 'drinks',
    price: 20,
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    subtitle: 'Chill Shot',
    category: 'drinks',
    price: 70,
    bestseller: true,
    badge: 'Crowd Fav',
  },

  // Mocktails (All ₹70)
  {
    id: 'blue-madness',
    name: 'Blue Madness',
    subtitle: 'Blue Lagoon',
    category: 'mocktails',
    price: 70,
    bestseller: true,
  },
  {
    id: 'dark-desire',
    name: 'Dark Desire',
    subtitle: 'Black Ocean',
    category: 'mocktails',
    price: 70,
    badge: 'House Special',
  },
  {
    id: 'purple-punch',
    name: 'Purple Punch',
    subtitle: 'Black Currant Mojito',
    category: 'mocktails',
    price: 70,
  },
  {
    id: 'minty-mood',
    name: 'Minty Mood',
    subtitle: 'Classic Mojito',
    category: 'mocktails',
    price: 70,
  },
  {
    id: 'kiwi-kicks',
    name: 'Kiwi Kicks',
    subtitle: 'Kiwi Cooler',
    category: 'mocktails',
    price: 70,
  },
  {
    id: 'mood-refresh',
    name: 'Mood Refresh',
    subtitle: 'Fresh Lime Soda',
    category: 'mocktails',
    price: 70,
  },

  // Maggie
  {
    id: 'simple-maggie',
    name: 'Simple Maggie',
    subtitle: 'Plain Classic Maggie',
    category: 'maggie',
    price: 50,
    cheeseEligible: true,
  },
  {
    id: 'veg-maggie',
    name: 'Veg Maggie',
    subtitle: 'Loaded with Fresh Veggies',
    category: 'maggie',
    price: 60,
    cheeseEligible: true,
  },
  {
    id: 'cheese-maggie',
    name: 'Cheese Maggie',
    subtitle: 'Melted Cheese Pull',
    category: 'maggie',
    price: 70,
    cheeseEligible: true,
  },
  {
    id: 'paneer-maggie',
    name: 'Paneer Maggie',
    subtitle: 'Soft Spiced Paneer Cubes',
    category: 'maggie',
    price: 80,
    cheeseEligible: true,
  },
  {
    id: 'paneer-cheese-maggie',
    name: 'Paneer Cheese Maggie',
    subtitle: 'Paneer + Extra Rich Cheese',
    category: 'maggie',
    price: 90,
    bestseller: true,
    cheeseEligible: true,
    badge: 'Top Pick',
  },

  // Sandwiches
  {
    id: 'veggie-punch',
    name: 'Veggie Punch',
    subtitle: 'Veggies & Cheese Grilled',
    category: 'sandwiches',
    price: 80,
    cheeseEligible: true,
  },
  {
    id: 'cheesy-crunch',
    name: 'Cheesy Crunch',
    subtitle: 'Corn, Cheese + Double Cheese',
    category: 'sandwiches',
    price: 90,
    cheeseEligible: true,
  },
  {
    id: 'paneer-punch',
    name: 'Paneer Punch',
    subtitle: 'Spiced Paneer & Cheese',
    category: 'sandwiches',
    price: 100,
    bestseller: true,
    cheeseEligible: true,
  },

  // Snacks & Potato
  {
    id: 'og-fries',
    name: 'OG Fries',
    subtitle: 'Classic Salted French Fries',
    category: 'snacks',
    price: 70,
    cheeseEligible: true,
  },
  {
    id: 'twisty-noob',
    name: 'Twisty Noob',
    subtitle: 'Crispy Spiral Potato',
    category: 'snacks',
    price: 70,
    bestseller: true,
    badge: 'Signature',
  },
  {
    id: 'fire-fries',
    name: 'Fire Fries',
    subtitle: 'Peri Peri Spiced Fries',
    category: 'snacks',
    price: 90,
    cheeseEligible: true,
  },
  {
    id: 'wedge-wala-swag',
    name: 'Wedge Wala Swag',
    subtitle: 'Seasoned Potato Wedges',
    category: 'snacks',
    price: 110,
    cheeseEligible: true,
  },

  // Pizza
  {
    id: 'tomato-twist',
    name: 'Tomato Twist',
    subtitle: 'Tomato & Melted Cheese',
    category: 'pizza',
    price: 99,
    cheeseEligible: true,
  },
  {
    id: 'green-monster',
    name: 'Green Monster',
    subtitle: 'Crisp Capsicum & Cheese',
    category: 'pizza',
    price: 99,
    cheeseEligible: true,
  },
  {
    id: 'onion-overload',
    name: 'Onion Overload',
    subtitle: 'Caramelized Onion & Cheese',
    category: 'pizza',
    price: 99,
    cheeseEligible: true,
  },
  {
    id: 'cheese-corn-pizza',
    name: 'Cheese Corn',
    subtitle: 'Sweet Corn & Cheese',
    category: 'pizza',
    price: 120,
    cheeseEligible: true,
  },
  {
    id: 'veggie-blast',
    name: 'Veggie Blast',
    subtitle: 'Loaded Mixed Veggies',
    category: 'pizza',
    price: 130,
    cheeseEligible: true,
  },
  {
    id: 'paneer-overload',
    name: 'Paneer Overload',
    subtitle: 'Loaded Paneer Pizza',
    category: 'pizza',
    price: 150,
    bestseller: true,
    cheeseEligible: true,
    badge: 'Squad Fav',
  },

  // Pasta
  {
    id: 'crazy-twists',
    name: 'Crazy Twists',
    subtitle: 'Fusilli Pasta',
    category: 'pasta',
    price: 90,
    cheeseEligible: true,
  },
  {
    id: 'pasta-party',
    name: 'Pasta Party',
    subtitle: 'Penne Pasta',
    category: 'pasta',
    price: 90,
    cheeseEligible: true,
  },

  // Hakka Noodles
  {
    id: 'desi-noodle-mood',
    name: 'Desi Noodle Mood',
    subtitle: 'Veg Hakka Noodles',
    category: 'noodles',
    price: 110,
    bestseller: true,
  },

  // Sweet Corn
  {
    id: 'corn-delight',
    name: 'Corn Delight',
    subtitle: 'Sweet Corn & Butter',
    category: 'sweet-corn',
    price: 70,
  },
];

export const MENU_ITEMS: MenuItem[] = RAW_MENU_ITEMS.map((item) => ({
  ...item,
  image: `/images/menu/${item.id}.jpg`,
}));

export const MOOD_COMBOS: MoodCombo[] = [
  {
    id: 'chai-break',
    name: 'Evening Chai-Chat',
    vibeNote: 'Dudh Wali Chai + Twisty Noob Spiral Potato',
    itemIds: ['dudh-wali-chai', 'twisty-noob'],
    totalPrice: 85,
    serves: 'Solo Chill',
  },
  {
    id: 'couple-vibe',
    name: 'Chill & Cheese Duo',
    vibeNote: 'Cold Coffee + Blue Madness + Paneer Cheese Maggie',
    itemIds: ['cold-coffee', 'blue-madness', 'paneer-cheese-maggie'],
    totalPrice: 230,
    serves: 'For 2',
  },
  {
    id: 'anime-squad',
    name: 'Anime Wall Squad Feast',
    vibeNote: 'Paneer Overload Pizza + Fire Fries + 2× Dudh Wali Chai + Dark Desire',
    itemIds: ['paneer-overload', 'fire-fries', 'dudh-wali-chai', 'dudh-wali-chai', 'dark-desire'],
    totalPrice: 340,
    serves: '3–4 Friends',
  },
];

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}
