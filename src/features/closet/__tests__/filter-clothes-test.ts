import { filterClothes, NO_FILTERS, toggle, valuesInCloset } from '../filter-clothes';
import type { ClothingItem } from '../types';

function item(id: string, overrides: Partial<ClothingItem>): ClothingItem {
  return {
    id,
    source: 'sample',
    name: id,
    category: 'top',
    type: 'tee',
    color: 'white',
    pattern: 'solid',
    style: 'casual',
    image: 1,
    ...overrides,
  };
}

const closet = [
  item('white-tee', {}),
  item('pink-cardigan', { color: 'pink', style: 'preppy' }),
  item('pink-dress', { category: 'dress', color: 'pink', style: 'romantic' }),
  item('green-skirt', { category: 'bottom', color: 'green', style: 'preppy' }),
];

const ids = (items: ClothingItem[]) => items.map(({ id }) => id);

describe('filterClothes', () => {
  it('returns everything, in order, when no filter is set', () => {
    expect(filterClothes(closet, NO_FILTERS)).toEqual(closet);
  });

  it('keeps only the chosen category', () => {
    expect(ids(filterClothes(closet, { ...NO_FILTERS, category: 'dress' }))).toEqual(['pink-dress']);
  });

  it('keeps items in any of the chosen colors', () => {
    const result = filterClothes(closet, { ...NO_FILTERS, colors: ['green', 'white'] });
    expect(ids(result)).toEqual(['white-tee', 'green-skirt']);
  });

  it('keeps items in any of the chosen styles', () => {
    const result = filterClothes(closet, { ...NO_FILTERS, styles: ['romantic', 'casual'] });
    expect(ids(result)).toEqual(['white-tee', 'pink-dress']);
  });

  it('requires category, color and style to all match when combined', () => {
    const result = filterClothes(closet, { category: 'top', colors: ['pink'], styles: ['preppy'] });
    expect(ids(result)).toEqual(['pink-cardigan']);
  });

  it('returns nothing when no item satisfies every filter', () => {
    const result = filterClothes(closet, { category: 'dress', colors: ['green'], styles: [] });
    expect(result).toEqual([]);
  });
});

describe('toggle', () => {
  it('adds a missing value and removes a present one', () => {
    expect(toggle(['pink'], 'green')).toEqual(['pink', 'green']);
    expect(toggle(['pink', 'green'], 'pink')).toEqual(['green']);
  });
});

describe('valuesInCloset', () => {
  it('lists only values the closet contains, in vocabulary order', () => {
    expect(valuesInCloset(closet, 'color', ['black', 'white', 'green', 'pink'])).toEqual([
      'white',
      'green',
      'pink',
    ]);
  });
});
