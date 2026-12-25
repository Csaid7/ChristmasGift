import type { ImageSource } from 'expo-image';

/** The six categories are also the six outfit slots. See docs/ARCHITECTURE.md. */
export const CATEGORIES = ['top', 'bottom', 'dress', 'shoes', 'outerwear', 'accessory'] as const;
export const COLORS = ['black', 'white', 'cream', 'brown', 'green', 'pink', 'red', 'blue'] as const;
export const PATTERNS = ['solid', 'striped', 'plaid', 'argyle', 'floral'] as const;
export const STYLES = ['casual', 'preppy', 'classic', 'romantic', 'party'] as const;

/** The garments we know, by category. Analyzer answers may use only these. */
export const TYPES = {
  top: ['tee', 'blouse', 'cardigan', 'sweater', 'sweater vest', 'tank'],
  bottom: ['mini skirt', 'midi skirt', 'jeans', 'trousers', 'shorts'],
  dress: ['slip dress', 'sundress', 'party dress', 'shirt dress'],
  shoes: ['mary janes', 'sneakers', 'boots', 'heels', 'loafers', 'flats'],
  outerwear: ['blazer', 'coat', 'jacket'],
  accessory: ['shoulder bag', 'beret', 'necklace', 'headband', 'scarf', 'belt'],
} as const satisfies Record<(typeof CATEGORIES)[number], readonly string[]>;

export type Category = (typeof CATEGORIES)[number];
export type ClothingType = (typeof TYPES)[Category][number];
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
  type: ClothingType;
  color: ClothingColor;
  pattern: Pattern;
  style: Style;
  image: ImageSource | number;
};
