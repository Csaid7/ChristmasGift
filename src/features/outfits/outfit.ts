import { CATEGORIES, type Category, type ClothingItem } from '@/features/closet/types';

/** Item IDs by slot. An item's slot is always its category, so each slot holds one item at most. */
export type OutfitSlots = Partial<Record<Category, string>>;

export type Outfit = { id: string; name: string; slots: OutfitSlots };

export const MAX_NAME_LENGTH = 40;

/** Slots that cannot be filled together with this one. */
const CONFLICTS: Partial<Record<Category, Category[]>> = {
  dress: ['top', 'bottom'],
  top: ['dress'],
  bottom: ['dress'],
};

/** The filled slots that choosing an item of this category would clear. */
export function conflictingSlots(slots: OutfitSlots, category: Category): Category[] {
  return (CONFLICTS[category] ?? []).filter((slot) => slots[slot] !== undefined);
}

export function removeItem(slots: OutfitSlots, slot: Category): OutfitSlots {
  const { [slot]: _removed, ...rest } = slots;
  return rest;
}

/** Fills the item's slot, replacing what was there and clearing anything that conflicts. */
export function placeItem(slots: OutfitSlots, item: ClothingItem): OutfitSlots {
  const compatible = conflictingSlots(slots, item.category).reduce(removeItem, slots);
  return { ...compatible, [item.category]: item.id };
}

/** The outfit's items in slot order. An item that is no longer in the closet is left out. */
export function itemsInOutfit(slots: OutfitSlots, closet: ClothingItem[]): ClothingItem[] {
  return CATEGORIES.flatMap(
    (slot) => closet.find((item) => item.id === slots[slot] && item.category === slot) ?? []
  );
}

/** Says what choosing an item of this category would take off, if anything. */
export function conflictHint(
  slots: OutfitSlots,
  category: Category,
  closet: ClothingItem[]
): string | undefined {
  const conflicts = conflictingSlots(slots, category);
  const names = itemsInOutfit(slots, closet)
    .filter((item) => conflicts.includes(item.category))
    .map(({ name }) => name);
  return names.length > 0 ? `Choosing a ${category} will take off the ${names.join(' and ')}.` : undefined;
}

export type OutfitErrors = { items?: string; name?: string };

/** What must be fixed before saving. Empty when the outfit is ready. */
export function outfitErrors({ name, slots }: Outfit): OutfitErrors {
  const errors: OutfitErrors = {};
  if (Object.keys(slots).length === 0) {
    errors.items = 'Choose at least one piece first.';
  }
  if (name.trim() === '') {
    errors.name = 'Give this outfit a name.';
  } else if (name.trim().length > MAX_NAME_LENGTH) {
    errors.name = `Keep the name to ${MAX_NAME_LENGTH} characters.`;
  }
  return errors;
}
