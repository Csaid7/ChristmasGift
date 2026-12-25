import type { InspirationAnalyzer } from './analyzer';
import type { ClothingAttributes } from './attributes';
import type { InspirationImageId } from './inspiration-images';

/** Written by hand. Nothing here comes from an AI. */
const ANSWERS: Record<InspirationImageId, ClothingAttributes[]> = {
  'plaid-moment': [
    { category: 'outerwear', type: 'blazer', color: 'green', pattern: 'plaid', style: 'preppy' },
    { category: 'top', type: 'tee', color: 'white', pattern: 'solid', style: 'casual' },
    { category: 'bottom', type: 'mini skirt', color: 'green', pattern: 'plaid', style: 'preppy' },
    { category: 'shoes', type: 'loafers', color: 'black', pattern: 'solid', style: 'preppy' },
    { category: 'accessory', type: 'headband', color: 'pink', pattern: 'solid', style: 'preppy' },
  ],
  'weekend-errands': [
    { category: 'outerwear', type: 'coat', color: 'brown', pattern: 'solid', style: 'classic' },
    { category: 'top', type: 'sweater', color: 'cream', pattern: 'striped', style: 'casual' },
    { category: 'bottom', type: 'jeans', color: 'blue', pattern: 'solid', style: 'casual' },
    { category: 'shoes', type: 'sneakers', color: 'white', pattern: 'solid', style: 'casual' },
    { category: 'accessory', type: 'shoulder bag', color: 'brown', pattern: 'solid', style: 'classic' },
  ],
  'holiday-sparkle': [
    { category: 'dress', type: 'slip dress', color: 'green', pattern: 'solid', style: 'party' },
    { category: 'outerwear', type: 'coat', color: 'cream', pattern: 'solid', style: 'classic' },
    { category: 'shoes', type: 'heels', color: 'black', pattern: 'solid', style: 'party' },
    { category: 'accessory', type: 'necklace', color: 'white', pattern: 'solid', style: 'party' },
  ],
  'garden-date': [
    { category: 'dress', type: 'sundress', color: 'pink', pattern: 'floral', style: 'romantic' },
    { category: 'outerwear', type: 'jacket', color: 'blue', pattern: 'solid', style: 'casual' },
    { category: 'shoes', type: 'flats', color: 'pink', pattern: 'solid', style: 'romantic' },
    { category: 'accessory', type: 'shoulder bag', color: 'cream', pattern: 'solid', style: 'romantic' },
  ],
};

/** A short wait, so the loading state a real service needs can be seen. */
const DELAY_MS = 700;

/** Prepared answers for the bundled pictures only. It has no network, key or cost. */
export const mockAnalyzer: InspirationAnalyzer = {
  async analyze({ id }) {
    if (!Object.hasOwn(ANSWERS, id)) {
      throw new Error('The mock analyzer only knows the bundled pictures');
    }
    await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
    return ANSWERS[id as InspirationImageId];
  },
};
