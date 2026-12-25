import type { ImageSource } from 'expo-image';

/** The six categories are also the six outfit slots. See docs/ARCHITECTURE.md. */
export const CATEGORIES = ['top', 'bottom', 'dress', 'shoes', 'outerwear', 'accessory'] as const;
export const COLORS = ['black', 'white', 'cream', 'brown', 'green', 'pink', 'red', 'blue'] as const;
export const PATTERNS = ['solid', 'striped', 'plaid', 'argyle', 'floral'] as const;
export const STYLES = ['casual', 'preppy', 'classic', 'romantic', 'party'] as const;

export type Category = (typeof CATEGORIES)[number];
export type ClothingColor = (typeof COLORS)[number];
export type Pattern = (typeof PATTERNS)[number];
export type Style = (typeof STYLES)[number];

export type ClothingItem = {
  id: string;
  /** Samples are demo clothes. They must never be presented as something the user owns. */
  source: 'sample' | 'owned';
  name: string;
  category: Category;
  /** The specific garment, such as "mini skirt". */
  type: string;
  color: ClothingColor;
  pattern: Pattern;
  style: Style;
  image: ImageSource | number;
};
