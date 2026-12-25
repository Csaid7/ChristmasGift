import { SAMPLE_CLOSET } from '../sample-closet';
import { CATEGORIES, TYPES } from '../types';

describe('sample closet', () => {
  it('has at least 12 items with unique IDs', () => {
    expect(SAMPLE_CLOSET.length).toBeGreaterThanOrEqual(12);
    expect(new Set(SAMPLE_CLOSET.map(({ id }) => id)).size).toBe(SAMPLE_CLOSET.length);
  });

  it('never marks a sample as owned', () => {
    expect(SAMPLE_CLOSET.every(({ source }) => source === 'sample')).toBe(true);
  });

  it('gives every sample a type that belongs to its category', () => {
    const misplaced = SAMPLE_CLOSET.filter(
      ({ category, type }) => !(TYPES[category] as readonly string[]).includes(type)
    );
    expect(misplaced).toEqual([]);
  });

  it('has something in every category', () => {
    const present = new Set(SAMPLE_CLOSET.map(({ category }) => category));
    expect(CATEGORIES.filter((category) => !present.has(category))).toEqual([]);
  });
});
