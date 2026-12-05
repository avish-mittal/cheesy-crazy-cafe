import { Beverage, MenuFoodItem } from '../types/beverage';

export const CAFE_META = {
  brandName: 'CHEESY CRAZY CAFE',
  shortBrand: 'CHEESY CRAZY',
  locationTag: 'PRATAP NAGAR · JAIPUR',
  whatsappNumber: '919116041993',
  costForTwo: '₹500 for two',
};

export const BEVERAGES: Beverage[] = [
  {
    id: 'classic-cold-coffee',
    index: '01',
    name: 'Classic Cold Coffee',
    category: 'SIGNATURE COLD COFFEE',
    kineticWord: 'COFFEE',
    tagline: "JAIPUR'S FAVOURITE CHILLED BREW.",
    description:
      'Thick, frothy café-style cold coffee blended with rich espresso roast, chilled milk, and silky cocoa-dusted foam.',
    tags: ['DOUBLE ROAST', 'THICK FROTH', 'CHILLED MILK'],
    price: 140,
    image: './assets/drinks/coffee.png',
    bgGradient:
      'radial-gradient(circle at 52% 45%, #8b5a3c 0%, #4b2b1a 46%, #170c06 100%)',
    cardGradient:
      'linear-gradient(155deg, #875538 0%, #462716 60%, #1d0f08 100%)',
    accentColor: '#f5cfa8',
    glowColor: 'rgba(218, 152, 98, 0.45)',
    pillTextColor: '#261309',
    ingredients: [
      { id: 'cc1', kind: 'bean', x: 24, y: 22, scale: 1.2, rotate: -22, depth: 26, duration: 5.2 },
      { id: 'cc2', kind: 'ice', x: 64, y: 24, scale: 1.05, rotate: 18, depth: 34, duration: 6.0 },
      { id: 'cc3', kind: 'cacao', x: 66, y: 68, scale: 1.15, rotate: 32, depth: 40, duration: 5.0 },
      { id: 'cc4', kind: 'bean', x: 33, y: 74, scale: 1.1, rotate: 44, depth: 28, duration: 5.7 },
      { id: 'cc5', kind: 'droplet', x: 38, y: 34, scale: 0.9, rotate: -12, depth: 20, duration: 4.5 },
      { id: 'cc6', kind: 'ice', x: 61, y: 47, scale: 0.85, rotate: 14, depth: 24, duration: 6.3 },
    ],
  },
  {
    id: 'caramel-swirl-shake',
    index: '02',
    name: 'Caramel Swirl Shake',
    category: 'SALTED CARAMEL SHAKE',
    kineticWord: 'CARAMEL',
    tagline: 'GOLDEN DRIZZLE. CLOUD FOAM.',
    description:
      'Creamy butterscotch caramel swirled through chilled espresso milk and crowned with whipped cream.',
    tags: ['CARAMEL DRIZZLE', 'WHIPPED CREAM', 'ICE BLENDED'],
    price: 179,
    image: './assets/drinks/caramel.png',
    bgGradient:
      'radial-gradient(circle at 52% 45%, #d68b49 0%, #83451d 48%, #2e1406 100%)',
    cardGradient:
      'linear-gradient(155deg, #cb7f3d 0%, #743b16 60%, #361907 100%)',
    accentColor: '#ffd7a8',
    glowColor: 'rgba(246, 174, 96, 0.48)',
    pillTextColor: '#361a08',
    ingredients: [
      { id: 'cs1', kind: 'caramel', x: 24, y: 23, scale: 1.15, rotate: -18, depth: 26, duration: 5.1 },
      { id: 'cs2', kind: 'bean', x: 64, y: 22, scale: 1.1, rotate: 24, depth: 36, duration: 6.0 },
      { id: 'cs3', kind: 'ice', x: 66, y: 66, scale: 1.1, rotate: -26, depth: 40, duration: 5.5 },
      { id: 'cs4', kind: 'caramel', x: 33, y: 72, scale: 1.2, rotate: 38, depth: 30, duration: 4.9 },
      { id: 'cs5', kind: 'bean', x: 36, y: 36, scale: 0.85, rotate: 10, depth: 20, duration: 6.4 },
      { id: 'cs6', kind: 'droplet', x: 61, y: 48, scale: 0.9, rotate: -15, depth: 22, duration: 4.6 },
    ],
  },
  {
    id: 'strawberry-cream-shake',
    index: '03',
    name: 'Strawberry Cream Shake',
    category: 'THICK BERRY MILKSHAKE',
    kineticWord: 'BERRY',
    tagline: 'CRUSHED BERRIES & VELVET CREAM.',
    description:
      'Hand-crushed sweet strawberries spun with rich vanilla ice cream and a light blush whipped crown.',
    tags: ['FRESH STRAWBERRY', 'ICE CREAM', 'BLUSH WHIP'],
    price: 189,
    image: './assets/drinks/strawberry.png',
    bgGradient:
      'radial-gradient(circle at 52% 45%, #ef87a5 0%, #a83959 46%, #451122 100%)',
    cardGradient:
      'linear-gradient(155deg, #e77999 0%, #9b3150 60%, #4d1425 100%)',
    accentColor: '#ffd5e2',
    glowColor: 'rgba(255, 145, 180, 0.48)',
    pillTextColor: '#451020',
    ingredients: [
      { id: 's1', kind: 'strawberry', x: 24, y: 22, scale: 1.15, rotate: -20, depth: 28, duration: 5.3 },
      { id: 's2', kind: 'ice', x: 65, y: 25, scale: 1.0, rotate: 16, depth: 35, duration: 6.1 },
      { id: 's3', kind: 'petal', x: 66, y: 67, scale: 1.25, rotate: 34, depth: 42, duration: 5.0 },
      { id: 's4', kind: 'strawberry', x: 32, y: 74, scale: 1.05, rotate: 14, depth: 30, duration: 5.8 },
      { id: 's5', kind: 'petal', x: 38, y: 26, scale: 0.9, rotate: -32, depth: 20, duration: 4.5 },
      { id: 's6', kind: 'droplet', x: 62, y: 46, scale: 0.85, rotate: 20, depth: 24, duration: 6.6 },
    ],
  },
  {
    id: 'mango-passion-cooler',
    index: '04',
    name: 'Mango Passion Cooler',
    category: 'TROPICAL ICED REFRESHER',
    kineticWord: 'MANGO',
    tagline: 'SUN-RIPENED MANGO OVER ICE.',
    description:
      'Juicy Alphonso mango puree and tangy passion fruit seeds shaken crisp for sunny Jaipur afternoons.',
    tags: ['ALPHONSO MANGO', 'PASSION FRUIT', 'CRUSHED ICE'],
    price: 159,
    image: './assets/drinks/tropical.png',
    bgGradient:
      'radial-gradient(circle at 52% 45%, #ffbe3b 0%, #d96b12 48%, #592004 100%)',
    cardGradient:
      'linear-gradient(155deg, #ffb42c 0%, #cf5f0d 60%, #682704 100%)',
    accentColor: '#ffeb99',
    glowColor: 'rgba(255, 198, 64, 0.5)',
    pillTextColor: '#451c02',
    ingredients: [
      { id: 't1', kind: 'passionfruit', x: 25, y: 20, scale: 1.2, rotate: -16, depth: 26, duration: 5.2 },
      { id: 't2', kind: 'mango', x: 65, y: 24, scale: 1.1, rotate: 25, depth: 38, duration: 6.0 },
      { id: 't3', kind: 'ice', x: 66, y: 68, scale: 1.08, rotate: -20, depth: 40, duration: 5.6 },
      { id: 't4', kind: 'mango', x: 32, y: 74, scale: 1.15, rotate: 18, depth: 32, duration: 4.9 },
      { id: 't5', kind: 'droplet', x: 38, y: 38, scale: 0.9, rotate: -10, depth: 20, duration: 6.4 },
      { id: 't6', kind: 'passionfruit', x: 61, y: 48, scale: 0.85, rotate: 32, depth: 24, duration: 5.1 },
    ],
  },
  {
    id: 'blueberry-velvet-shake',
    index: '05',
    name: 'Blueberry Velvet Shake',
    category: 'EXOTIC CREAM SHAKE',
    kineticWord: 'VELVET',
    tagline: 'WILD BERRY COMPOTE & CREAM.',
    description:
      'Rich blueberry compote layered into thick chilled cream and finished with crushed berries.',
    tags: ['BLUEBERRY COMPOTE', 'THICK CREAM', 'ICE CUBES'],
    price: 199,
    image: './assets/drinks/berry.png',
    bgGradient:
      'radial-gradient(circle at 52% 45%, #9c82dc 0%, #584396 46%, #201542 100%)',
    cardGradient:
      'linear-gradient(155deg, #8e74d4 0%, #4d3988 60%, #241848 100%)',
    accentColor: '#e2d7ff',
    glowColor: 'rgba(176, 152, 245, 0.48)',
    pillTextColor: '#1f1440',
    ingredients: [
      { id: 'b1', kind: 'blueberry', x: 25, y: 21, scale: 1.2, rotate: -14, depth: 28, duration: 5.5 },
      { id: 'b2', kind: 'lavender', x: 65, y: 24, scale: 1.15, rotate: 24, depth: 34, duration: 6.3 },
      { id: 'b3', kind: 'ice', x: 66, y: 67, scale: 1.05, rotate: -22, depth: 40, duration: 5.2 },
      { id: 'b4', kind: 'blueberry', x: 32, y: 73, scale: 1.1, rotate: 16, depth: 30, duration: 4.8 },
      { id: 'b5', kind: 'petal', x: 37, y: 38, scale: 0.95, rotate: 42, depth: 22, duration: 6.5 },
      { id: 'b6', kind: 'blueberry', x: 62, y: 46, scale: 0.85, rotate: -30, depth: 24, duration: 5.0 },
    ],
  },
  {
    id: 'oreo-choco-freakshake',
    index: '06',
    name: 'Oreo Choco Freakshake',
    category: 'BELGIAN CHOCO CRUNCH',
    kineticWord: 'OREO',
    tagline: 'CRUSHED OREO MEETS DARK FUDGE.',
    description:
      'Double dark chocolate fudge blended thick with crushed Oreo cookies, chilled milk, and whipped cocoa foam.',
    tags: ['OREO CRUMBLE', 'DARK FUDGE', 'WHIPPED CREAM'],
    price: 209,
    image: './assets/drinks/oreo.png',
    bgGradient:
      'radial-gradient(circle at 52% 45%, #754a36 0%, #3a2016 48%, #100907 100%)',
    cardGradient:
      'linear-gradient(155deg, #68402e 0%, #321b12 60%, #140a07 100%)',
    accentColor: '#ebd0bd',
    glowColor: 'rgba(180, 118, 86, 0.42)',
    pillTextColor: '#1f100a',
    ingredients: [
      { id: 'mo1', kind: 'cacao', x: 24, y: 22, scale: 1.15, rotate: -22, depth: 26, duration: 5.4 },
      { id: 'mo2', kind: 'bean', x: 65, y: 25, scale: 1.1, rotate: 28, depth: 36, duration: 6.1 },
      { id: 'mo3', kind: 'ice', x: 66, y: 68, scale: 1.05, rotate: -18, depth: 42, duration: 5.0 },
      { id: 'mo4', kind: 'cacao', x: 33, y: 74, scale: 1.1, rotate: 34, depth: 28, duration: 5.8 },
      { id: 'mo5', kind: 'bean', x: 37, y: 36, scale: 0.9, rotate: -40, depth: 20, duration: 4.7 },
      { id: 'mo6', kind: 'droplet', x: 61, y: 47, scale: 0.85, rotate: 16, depth: 24, duration: 6.4 },
    ],
  },
];

export const CAFE_FOOD_MENU: MenuFoodItem[] = [
  {
    id: 'tandoori-paneer-pizza',
    name: 'Tandoori Paneer Pizza',
    category: 'pizzas',
    categoryLabel: 'CHEESY WOOD-STYLE PIZZA',
    description:
      'Smoky tandoori-marinated paneer cubes, crisp capsicum, red onion, and bubbling double mozzarella pull.',
    price: 219,
    badge: 'Bestseller',
    image: './assets/food/tandoori-pizza.jpg',
    accentGradient: 'linear-gradient(155deg, #2b140c 0%, #170c08 100%)',
    tags: ['DOUBLE CHEESE', 'SMOKY PANEER'],
  },
  {
    id: 'veg-cheese-corn-pizza',
    name: 'Cheese Corn Burst Pizza',
    category: 'pizzas',
    categoryLabel: 'CHEESY WOOD-STYLE PIZZA',
    description:
      'Golden sweet corn kernels over rich oregano marinara and an extra-creamy molten cheese crust.',
    price: 189,
    badge: 'House Classic',
    image: './assets/food/cheese-corn-pizza.jpg',
    accentGradient: 'linear-gradient(155deg, #2a190a 0%, #140d06 100%)',
    tags: ['SWEET CORN', 'MOLTEN CRUST'],
  },
  {
    id: 'cheesy-crazy-burger',
    name: 'Cheese Burst Veg Burger',
    category: 'bites',
    categoryLabel: 'GOURMET BURGER',
    description:
      'Crispy herb-potato patty oozing liquid cheddar, chipotle mayo, pickled jalapeños, and toasted brioche bun.',
    price: 159,
    badge: 'Pratap Nagar Hit',
    image: './assets/food/cheese-burger.jpg',
    accentGradient: 'linear-gradient(155deg, #29150c 0%, #140b07 100%)',
    tags: ['LIQUID CHEDDAR', 'CHIPOTLE MAYO'],
  },
  {
    id: 'kurkure-paneer-momos',
    name: 'Crispy Cheese Momos',
    category: 'bites',
    categoryLabel: 'CAFE QUICK BITES',
    description:
      'Golden crunchy momos stuffed with spiced paneer & melted cheese, served with fiery red garlic chutney.',
    price: 149,
    badge: 'Crowd Favorite',
    image: './assets/food/crispy-momos.jpg',
    accentGradient: 'linear-gradient(155deg, #2a1010 0%, #140808 100%)',
    tags: ['EXTRA CRUNCH', 'GARLIC DIP'],
  },
  {
    id: 'choco-lava-icecream',
    name: 'Choco Lava & Ice Cream',
    category: 'desserts',
    categoryLabel: 'WARM DESSERT',
    description:
      'Warm molten dark chocolate lava cake paired with a generous scoop of cold vanilla bean ice cream.',
    price: 169,
    badge: 'Must Try',
    image: './assets/food/choco-lava.jpg',
    accentGradient: 'linear-gradient(155deg, #231510 0%, #100907 100%)',
    tags: ['MOLTEN FUDGE', 'VANILLA SCOOP'],
  },
  {
    id: 'squad-hangout-combo',
    name: 'Pratap Nagar Squad Combo',
    category: 'pizzas',
    categoryLabel: 'SAVE ₹60 · BEST VALUE',
    description:
      'Any 1 Cheesy Wood-Style Pizza + Crispy Cheese Momos + 2 Classic Cold Coffees. Built for college hangouts.',
    price: 499,
    badge: 'Save ₹60',
    image: './assets/food/tandoori-pizza.jpg',
    accentGradient: 'linear-gradient(155deg, #2c1e0c 0%, #140f08 100%)',
    tags: ['PIZZA + MOMOS', '2 COLD COFFEES'],
  },
];

export const CUSTOMIZATION_OPTIONS = {
  sizes: [
    { label: 'Regular' as const, sub: '350 ml', delta: 0 },
    { label: 'Large' as const, sub: '450 ml', delta: 40 },
  ],
  milks: [
    { label: 'Regular Milk' as const, delta: 0 },
    { label: 'Oat Milk' as const, delta: 35 },
    { label: 'Almond Milk' as const, delta: 40 },
    { label: 'Coconut Milk' as const, delta: 30 },
  ],
  sweetness: ['Classic', 'Light (50%)', 'Zero Sugar'] as const,
  ice: ['Regular Ice', 'Less Ice', 'Extra Ice'] as const,
  addons: [
    { id: 'cold-foam', label: 'Velvet Cold Foam', price: 35 },
    { id: 'espresso-shot', label: 'Extra Espresso Shot', price: 45 },
    { id: 'crystal-boba', label: 'Choco Chips / Ice Cream', price: 40 },
  ],
};

export interface QuickMenuItem {
  id: string;
  name: string;
  group: 'Sandwiches & Wraps' | 'Fries & Maggi' | 'Hot & Cold Classics';
  price: number;
  note: string;
}

export const QUICK_DINE_IN_MENU: QuickMenuItem[] = [
  {
    id: 'qm-cheese-sandwich',
    name: 'Triple Cheese Grilled Sandwich',
    group: 'Sandwiches & Wraps',
    price: 129,
    note: 'Mozzarella, cheddar, sweet corn & herb mayo',
  },
  {
    id: 'qm-tandoori-wrap',
    name: 'Smoky Paneer Tikka Wrap',
    group: 'Sandwiches & Wraps',
    price: 149,
    note: 'Charred paneer, crunchy slaw & mint-chipotle',
  },
  {
    id: 'qm-club-sandwich',
    name: 'Bombay Masala Club Sandwich',
    group: 'Sandwiches & Wraps',
    price: 139,
    note: '3-layer toast with spiced potato & cheese',
  },
  {
    id: 'qm-peri-fries',
    name: 'Loaded Peri-Peri Cheese Fries',
    group: 'Fries & Maggi',
    price: 129,
    note: 'Crispy fries drenched in warm cheddar sauce',
  },
  {
    id: 'qm-cheese-maggi',
    name: 'Double Cheese Tadka Maggi',
    group: 'Fries & Maggi',
    price: 99,
    note: 'Butter-tossed masala Maggi with melted cheese',
  },
  {
    id: 'qm-chilli-garlic-noodles',
    name: 'Chilli Garlic Hakka Noodles',
    group: 'Fries & Maggi',
    price: 159,
    note: 'Street-style wok-tossed veggies & schezwan kick',
  },
  {
    id: 'qm-hazelnut-cappuccino',
    name: 'Hot Hazelnut Cappuccino',
    group: 'Hot & Cold Classics',
    price: 119,
    note: 'Fresh espresso shot with steamed microfoam',
  },
  {
    id: 'qm-kitkat-shake',
    name: 'KitKat Crunch Freakshake',
    group: 'Hot & Cold Classics',
    price: 199,
    note: 'Blended chocolate wafer & whipped cream',
  },
  {
    id: 'qm-mint-mojito',
    name: 'Fresh Virgin Mint Mojito',
    group: 'Hot & Cold Classics',
    price: 109,
    note: 'Crushed mint, lemon zest & chilled soda fizz',
  },
];

export const STORE_LOCATIONS = [
  {
    city: 'PRATAP NAGAR · SECTOR 18 / 11',
    address:
      '112/SP-4, Sector 11 Road, Near Govt. Dispensary, Kumbha Marg, Pratap Nagar, Jaipur 302033',
    hours: 'Daily · 11:00 AM – 11:00 PM',
    specialty: 'Flagship Hangout · Dine-In, Takeaway & Delivery',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Cheesy+Crazy+Cafe+Pratap+Nagar+Sector+18+Jaipur',
  },
  {
    city: 'JOHRI BAZAAR · PINK CITY',
    address: 'Shop No. 300, Main Johri Bazaar, Pink City, Jaipur 302003',
    hours: 'Daily · 11:00 AM – 11:00 PM',
    specialty: 'Walled City Cheese Pizzas & Shakes',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Cheesy+Crazy+Cafe+Johri+Bazaar+Jaipur',
  },
  {
    city: 'LALARPURA · GANDHI PATH WEST',
    address:
      'Ground Floor, Plot No. B-137, Maa Hinglaj Nagar, Gandhi Path West, Jaipur',
    hours: 'Daily · 11:30 AM – 10:30 PM · +91 91160 41993',
    specialty: 'Late-Evening Shakes, Momos & Pasta',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Cheesy+Crazy+Cafe+Lalarpura+Jaipur',
  },
];
