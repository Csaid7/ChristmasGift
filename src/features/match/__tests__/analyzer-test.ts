import { SAMPLE_CLOSET } from '@/features/closet/sample-closet';

import { analyzeInspiration, type InspirationAnalyzer } from '../analyzer';
import { INSPIRATION_IMAGES, type InspirationImageId } from '../inspiration-images';
import { matchCloset } from '../match-closet';
import { mockAnalyzer } from '../mock-analyzer';

describe('analyzeInspiration', () => {
  it('rejects a malformed answer from any analyzer', async () => {
    const broken = { analyze: async () => [{ category: 'hat' }] } as unknown as InspirationAnalyzer;
    await expect(analyzeInspiration(broken, INSPIRATION_IMAGES[0])).rejects.toThrow();
  });
});

/** What each picture shows, checked by eye against the artwork. */
const PICTURED: Record<InspirationImageId, string[]> = {
  'plaid-moment': [
    'green plaid preppy blazer',
    'white solid casual tee',
    'green plaid preppy mini skirt',
    'black solid preppy loafers',
    'pink solid preppy headband',
  ],
  'weekend-errands': [
    'brown solid classic coat',
    'cream striped casual sweater',
    'blue solid casual jeans',
    'white solid casual sneakers',
    'brown solid classic shoulder bag',
  ],
  'holiday-sparkle': [
    'green solid party slip dress',
    'cream solid classic coat',
    'black solid party heels',
    'white solid party necklace',
  ],
  'garden-date': [
    'pink floral romantic sundress',
    'blue solid casual jacket',
    'pink solid romantic flats',
    'cream solid romantic shoulder bag',
  ],
};

describe('mockAnalyzer', () => {
  it.each(INSPIRATION_IMAGES)('describes the clothes pictured in "$name"', async (image) => {
    const pieces = await mockAnalyzer.analyze(image);
    expect(
      pieces.map(({ color, pattern, style, type }) => `${color} ${pattern} ${style} ${type}`)
    ).toEqual(PICTURED[image.id]);
  });

  it.each(INSPIRATION_IMAGES)('has a valid answer for "$name", the same every time', async (image) => {
    const first = await analyzeInspiration(mockAnalyzer, image);
    expect(first.length).toBeGreaterThan(0);
    expect(await analyzeInspiration(mockAnalyzer, image)).toEqual(first);
  });

  it('refuses a picture it has no answer for, rather than making one up', async () => {
    const upload = { ...INSPIRATION_IMAGES[0], id: 'her-photo' };
    await expect(mockAnalyzer.analyze(upload)).rejects.toThrow();
  });
});

it('shows every kind of result somewhere in the demo', async () => {
  const looks = await Promise.all(INSPIRATION_IMAGES.map((image) => mockAnalyzer.analyze(image)));
  const matches = looks.flatMap((pieces) => matchCloset(pieces, SAMPLE_CLOSET));
  expect(matches.some(({ strong }) => strong.length > 0)).toBe(true);
  expect(matches.some(({ strong, alternatives }) => !strong.length && alternatives.length)).toBe(true);
  expect(matches.some(({ strong, alternatives }) => !strong.length && !alternatives.length)).toBe(true);
});
