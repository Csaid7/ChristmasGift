import { CATEGORIES, type Category, type ClothingItem } from '@/features/closet/types';

import { type Outfit, outfitErrors, placeItem, removeItem } from './outfit';

export type OutfitsState = {
  /** The outfit in the builder. It shares its ID with a saved outfit while that one is being edited. */
  draft: Outfit;
  /** Newest first. */
  saved: Outfit[];
  /** Used for the next new outfit's ID. */
  nextId: number;
};

export type OutfitsAction =
  | { type: 'place'; item: ClothingItem }
  | { type: 'remove'; slot: Category }
  | { type: 'rename'; name: string }
  | { type: 'clear' }
  /** Begins a new outfit with these items, such as the ones chosen in Match. */
  | { type: 'start'; items: ClothingItem[] }
  | { type: 'save' }
  | { type: 'open'; id: string }
  | { type: 'delete'; id: string };

const newOutfit = (number: number): Outfit => ({ id: `demo-outfit-${number}`, name: '', slots: {} });

export const INITIAL_OUTFITS: OutfitsState = { draft: newOutfit(1), saved: [], nextId: 2 };

const startNew = (state: OutfitsState): OutfitsState => ({
  ...state,
  draft: newOutfit(state.nextId),
  nextId: state.nextId + 1,
});

export function outfitsReducer(state: OutfitsState, action: OutfitsAction): OutfitsState {
  const { draft, saved } = state;
  switch (action.type) {
    case 'place':
      return { ...state, draft: { ...draft, slots: placeItem(draft.slots, action.item) } };
    case 'remove':
      return { ...state, draft: { ...draft, slots: removeItem(draft.slots, action.slot) } };
    case 'rename':
      return { ...state, draft: { ...draft, name: action.name } };
    case 'clear':
      return startNew(state);
    case 'start': {
      const fresh = startNew(state);
      return { ...fresh, draft: { ...fresh.draft, slots: action.items.reduce(placeItem, {}) } };
    }
    case 'save': {
      if (Object.keys(outfitErrors(draft)).length > 0) {
        return state;
      }
      const outfit = { ...draft, name: draft.name.trim() };
      return startNew({
        ...state,
        saved: isEditing(state)
          ? saved.map((other) => (other.id === outfit.id ? outfit : other))
          : [outfit, ...saved],
      });
    }
    case 'open': {
      const outfit = saved.find(({ id }) => id === action.id);
      return outfit ? { ...state, draft: outfit } : state;
    }
    case 'delete': {
      const remaining = { ...state, saved: saved.filter(({ id }) => id !== action.id) };
      return draft.id === action.id ? startNew(remaining) : remaining;
    }
  }
}

/** Whether the builder holds an outfit that is already saved. */
export function isEditing({ draft, saved }: OutfitsState): boolean {
  return saved.some(({ id }) => id === draft.id);
}

/** Whether opening another outfit would lose work. */
export function hasUnsavedChanges({ draft, saved }: OutfitsState): boolean {
  const original = saved.find(({ id }) => id === draft.id);
  return (
    draft.name.trim() !== (original?.name ?? '') ||
    CATEGORIES.some((slot) => draft.slots[slot] !== original?.slots[slot])
  );
}
