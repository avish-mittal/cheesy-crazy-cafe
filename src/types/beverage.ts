export type IngredientKind =
  | 'leaf'
  | 'ice'
  | 'bean'
  | 'caramel'
  | 'strawberry'
  | 'mango'
  | 'passionfruit'
  | 'blueberry'
  | 'lavender'
  | 'cacao'
  | 'petal'
  | 'droplet';

export interface FloatingIngredient {
  id: string;
  kind: IngredientKind;
  /** Percentage from left of hero stage */
  x: number;
  /** Percentage from top of hero stage */
  y: number;
  /** Scale multiplier */
  scale: number;
  /** Initial rotation in degrees */
  rotate: number;
  /** Parallax depth factor (higher moves faster on mousemove) */
  depth: number;
  /** Float animation duration in seconds */
  duration: number;
  /** Slight blur for foreground/background depth */
  blur?: number;
}

export interface Beverage {
  id: string;
  index: string;
  name: string;
  category: string;
  kineticWord: string;
  tagline: string;
  description: string;
  tags: string[];
  price: number;
  image: string;
  bgGradient: string;
  cardGradient: string;
  accentColor: string;
  glowColor: string;
  pillTextColor: string;
  ingredients: FloatingIngredient[];
}

export interface CustomizationSelection {
  size: 'Regular' | 'Large';
  milk: 'Regular Milk' | 'Oat Milk' | 'Almond Milk' | 'Coconut Milk';
  sweetness: 'Classic' | 'Light (50%)' | 'Zero Sugar';
  ice: 'Regular Ice' | 'Less Ice' | 'Extra Ice';
  addons: string[];
}

export interface MenuFoodItem {
  id: string;
  name: string;
  category: 'pizzas' | 'bites' | 'desserts';
  categoryLabel: string;
  description: string;
  price: number;
  badge: string;
  image: string;
  accentGradient: string;
  tags: string[];
}

export interface CartItem {
  cartId: string;
  beverage: Beverage;
  customization: CustomizationSelection;
  quantity: number;
  unitPrice: number;
}
