import { SAMPLE_CLOSET } from '../sample-closet';
import { CATEGORIES } from '../types';

describe('sample closet', () => {
  it('has at least 12 items with unique IDs', () => {
    expect(SAMPLE_CLOSET.length).toBeGreaterThanOrEqual(12);
    expect(new Set(SAMPLE_CLOSET.map(({ id }) => id)).size).toBe(SAMPLE_CLOSET.length);
  });

  it('never marks a sample as owned', () => {
    expect(SAMPLE_CLOSET.every(({ source }) => source === 'sample')).toBe(true);
  });

  it('has something in every category', () => {
    const present = new Set(SAMPLE_CLOSET.map(({ category }) => category));
    expect(CATEGORIES.filter((category) => !present.has(category))).toEqual([]);
  });
});
