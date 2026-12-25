import {
  CATEGORIES,
  type Category,
  type ClothingColor,
  type ClothingType,
  COLORS,
  type Pattern,
  PATTERNS,
  type Style,
  STYLES,
  TYPES,
} from '@/features/closet/types';

/** One piece of clothing seen in an inspiration picture. `null` means the analyzer could not tell. */
export type ClothingAttributes = {
  category: Category;
  type: ClothingType | null;
  color: ClothingColor | null;
  pattern: Pattern | null;
  style: Style | null;
};

function oneOf<T extends string>(allowed: readonly T[], value: unknown, field: string): T {
  const known = allowed.find((option) => option === value);
  if (known === undefined) {
    throw new Error(`Analysis has an unexpected ${field}`);
  }
  return known;
}

function parsePiece(data: unknown): ClothingAttributes {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Analysis has a piece that is not an object');
  }
  const piece = data as Record<string, unknown>;
  const optional = <T extends string>(allowed: readonly T[], field: string) =>
    piece[field] === null ? null : oneOf(allowed, piece[field], field);

  const category = oneOf(CATEGORIES, piece.category, 'category');
  return {
    category,
    type: optional<ClothingType>(TYPES[category], 'type'),
    color: optional(COLORS, 'color'),
    pattern: optional(PATTERNS, 'pattern'),
    style: optional(STYLES, 'style'),
  };
}

/**
 * Checks an analyzer's answer against our own lists. AI output is untrusted, so one bad value rejects
 * the whole answer instead of being guessed at.
 */
export function parseAttributes(data: unknown): ClothingAttributes[] {
  if (!Array.isArray(data)) {
    throw new Error('Analysis is not a list');
  }
  return data.map(parsePiece);
}
