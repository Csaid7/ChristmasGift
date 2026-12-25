import type { Category, ClothingColor, ClothingItem, Style } from './types';

export type ClosetFilters = {
  /** `null` means every category. */
  category: Category | null;
  /** An empty list means any color. */
  colors: ClothingColor[];
  /** An empty list means any style. */
  styles: Style[];
};

export const NO_FILTERS: ClosetFilters = { category: null, colors: [], styles: [] };

export function filterClothes(items: ClothingItem[], filters: ClosetFilters): ClothingItem[] {
  const { category, colors, styles } = filters;
  return items.filter(
    (item) =>
      (category === null || item.category === category) &&
      (colors.length === 0 || colors.includes(item.color)) &&
      (styles.length === 0 || styles.includes(item.style))
  );
}

/** Adds the value if it is missing, or removes it if it is present. */
export function toggle<T>(values: T[], value: T): T[] {
  return values.includes(value) ? values.filter((v) => v !== value) : [...values, value];
}

/** The values the closet actually contains, so filters never offer a dead end. */
export function valuesInCloset<K extends 'color' | 'style'>(
  items: ClothingItem[],
  key: K,
  vocabulary: readonly ClothingItem[K][]
): ClothingItem[K][] {
  return vocabulary.filter((value) => items.some((item) => item[key] === value));
}
