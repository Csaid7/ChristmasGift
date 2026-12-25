import { SAMPLE_CLOSET } from '@/features/closet/sample-closet';
import type { ClothingItem } from '@/features/closet/types';

import type { ClothingAttributes } from '../attributes';
import { matchCloset, strongestOutfit } from '../match-closet';

const wanted: ClothingAttributes = {
  category: 'top',
  type: 'tee',
  color: 'white',
  pattern: 'solid',
  style: 'casual',
};

const item = (id: string, changes: Partial<ClothingItem> = {}): ClothingItem => ({
  id,
  source: 'sample',
  name: id,
  image: 0,
  category: 'top',
  type: 'tee',
  color: 'white',
  pattern: 'solid',
  style: 'casual',
  ...changes,
});

const matchOne = (closet: ClothingItem[], piece = wanted) => matchCloset([piece], closet)[0];
const scoreOf = (changes: Partial<ClothingItem>) => {
  const { strong, alternatives } = matchOne([item('a', changes)]);
  return [...strong, ...alternatives][0]?.score;
};

describe('scoring', () => {
  it('gives an exact match 100', () => {
    expect(matchOne([item('a')]).strong).toEqual([
      { item: item('a'), score: 100, shared: ['type', 'color', 'pattern', 'style'] },
    ]);
  });

  it('takes away 40 for type, 30 for color, 15 for pattern and 15 for style', () => {
    expect(scoreOf({ type: 'blouse' })).toBe(60);
    expect(scoreOf({ color: 'pink' })).toBe(70);
    expect(scoreOf({ pattern: 'striped' })).toBe(85);
    expect(scoreOf({ style: 'party' })).toBe(85);
  });

  it('never matches another category, however similar', () => {
    const { strong, alternatives } = matchOne([item('a', { category: 'outerwear' })]);
    expect([...strong, ...alternatives]).toEqual([]);
  });

  it('gives an unknown attribute no points', () => {
    const { alternatives } = matchOne([item('a')], { ...wanted, color: null });
    expect(alternatives).toEqual([{ item: item('a'), score: 70, shared: ['type', 'pattern', 'style'] }]);
  });
});

describe('strong, alternative and missing', () => {
  // Reachable scores nearest the limits: 85 and 70 around 75, 55 and 45 around 50.
  it('puts 85 in strong and 70 in alternatives', () => {
    const { strong, alternatives } = matchOne([
      item('strong', { style: 'party' }),
      item('alternative', { color: 'pink' }),
    ]);
    expect(strong.map((match) => match.item.id)).toEqual(['strong']);
    expect(alternatives.map((match) => match.item.id)).toEqual(['alternative']);
  });

  it('keeps 55 as an alternative and drops 45', () => {
    const { strong, alternatives } = matchOne([
      item('fifty-five', { color: 'pink', pattern: 'striped' }),
      item('forty-five', { type: 'blouse', style: 'party' }),
    ]);
    expect(strong).toEqual([]);
    expect(alternatives.map((match) => match.item.id)).toEqual(['fifty-five']);
  });

  it('returns a piece with no matches when the closet is empty', () => {
    expect(matchOne([])).toEqual({ piece: wanted, strong: [], alternatives: [] });
  });
});

describe('order', () => {
  it('puts the best score first and breaks ties by ID, whatever order the closet is in', () => {
    const closet = [item('b', { style: 'party' }), item('c'), item('a', { style: 'party' })];
    const ids = (items: ClothingItem[]) => matchOne(items).strong.map((match) => match.item.id);
    expect(ids(closet)).toEqual(['c', 'a', 'b']);
    expect(ids([...closet].reverse())).toEqual(['c', 'a', 'b']);
  });

  it('answers in the order the pieces were found', () => {
    const shoes: ClothingAttributes = { ...wanted, category: 'shoes', type: 'boots' };
    expect(matchCloset([shoes, wanted], SAMPLE_CLOSET).map(({ piece }) => piece)).toEqual([shoes, wanted]);
  });
});

describe('closet safety', () => {
  it('refuses a closet that mixes samples with owned clothes', () => {
    expect(() => matchCloset([wanted], [item('a'), item('b', { source: 'owned' })])).toThrow(/mix/);
  });

  it('works with owned clothes alone', () => {
    expect(matchOne([item('a', { source: 'owned' })]).strong).toHaveLength(1);
  });
});

describe('strongestOutfit', () => {
  it('takes the best strong match for each piece and leaves alternatives out', () => {
    const jeans: ClothingAttributes = { ...wanted, category: 'bottom', type: 'jeans', color: 'blue' };
    const closet = [
      item('best'),
      item('second', { style: 'party' }),
      item('black-jeans', { category: 'bottom', type: 'jeans', color: 'black' }),
    ];
    expect(strongestOutfit(matchCloset([wanted, jeans], closet))).toEqual({ top: 'best' });
  });

  it('keeps the first piece when two need the same slot', () => {
    const blouse: ClothingAttributes = { ...wanted, type: 'blouse' };
    const closet = [item('tee'), item('blouse', { type: 'blouse' })];
    expect(strongestOutfit(matchCloset([wanted, blouse], closet))).toEqual({ top: 'tee' });
  });

  it('never puts a dress with a top', () => {
    const dress: ClothingAttributes = { ...wanted, category: 'dress', type: 'sundress' };
    const closet = [item('tee'), item('dress', { category: 'dress', type: 'sundress' })];
    expect(strongestOutfit(matchCloset([dress, wanted], closet))).toEqual({ dress: 'dress' });
  });
});
