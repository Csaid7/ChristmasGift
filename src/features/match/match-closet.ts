import type { ClothingItem } from '@/features/closet/types';
import { conflictingSlots, type OutfitSlots, placeItem } from '@/features/outfits/outfit';

import type { ClothingAttributes } from './attributes';

/** What each shared attribute is worth. They add up to 100. */
const POINTS = { type: 40, color: 30, pattern: 15, style: 15 } as const;
const STRONG_SCORE = 75;
const ALTERNATIVE_SCORE = 50;

export type SharedAttribute = keyof typeof POINTS;
const ATTRIBUTES = Object.keys(POINTS) as SharedAttribute[];

export type ScoredItem = { item: ClothingItem; score: number; shared: SharedAttribute[] };

/** The closet's answer for one piece. The piece is missing when both lists are empty. */
export type PieceMatch = {
  piece: ClothingAttributes;
  /** Best first. */
  strong: ScoredItem[];
  /** Best first. */
  alternatives: ScoredItem[];
};

export function isMissing({ strong, alternatives }: PieceMatch): boolean {
  return strong.length + alternatives.length === 0;
}

function scoreItem(piece: ClothingAttributes, item: ClothingItem): ScoredItem {
  const shared = ATTRIBUTES.filter((attribute) => piece[attribute] === item[attribute]);
  const score = shared.reduce((total, attribute) => total + POINTS[attribute], 0);
  return { item, score, shared };
}

function byScoreThenId(a: ScoredItem, b: ScoredItem): number {
  return b.score - a.score || (a.item.id < b.item.id ? -1 : 1);
}

/**
 * Finds the clothes in one closet that come closest to each piece.
 * The same pieces and closet always give the same answer. See docs/ARCHITECTURE.md for the rules.
 */
export function matchCloset(pieces: ClothingAttributes[], closet: ClothingItem[]): PieceMatch[] {
  if (new Set(closet.map(({ source }) => source)).size > 1) {
    throw new Error('A closet must not mix samples with owned clothes');
  }
  return pieces.map((piece) => {
    const scored = closet
      .filter((item) => item.category === piece.category)
      .map((item) => scoreItem(piece, item))
      .sort(byScoreThenId);
    return {
      piece,
      strong: scored.filter(({ score }) => score >= STRONG_SCORE),
      alternatives: scored.filter(({ score }) => score >= ALTERNATIVE_SCORE && score < STRONG_SCORE),
    };
  });
}

/** An outfit from the best strong matches. Earlier pieces win when two cannot be worn together. */
export function strongestOutfit(matches: PieceMatch[]): OutfitSlots {
  return matches.reduce<OutfitSlots>((slots, { strong }) => {
    const best = strong[0]?.item;
    const fits = best && !slots[best.category] && conflictingSlots(slots, best.category).length === 0;
    return fits ? placeItem(slots, best) : slots;
  }, {});
}
