import { SAMPLE_CLOSET } from '@/features/closet/sample-closet';

import { analyzeInspiration, type InspirationAnalyzer } from '../analyzer';
import { INSPIRATION_IMAGES } from '../inspiration-images';
import { matchCloset } from '../match-closet';
import { mockAnalyzer } from '../mock-analyzer';

describe('analyzeInspiration', () => {
  it('rejects a malformed answer from any analyzer', async () => {
    const broken = { analyze: async () => [{ category: 'hat' }] } as unknown as InspirationAnalyzer;
    await expect(analyzeInspiration(broken, INSPIRATION_IMAGES[0])).rejects.toThrow();
  });
});

describe('mockAnalyzer', () => {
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
