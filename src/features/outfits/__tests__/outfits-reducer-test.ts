import { SAMPLE_CLOSET } from '@/features/closet/sample-closet';

import {
  hasUnsavedChanges,
  INITIAL_OUTFITS,
  isEditing,
  type OutfitsAction,
  outfitsReducer,
  type OutfitsState,
} from '../outfits-reducer';

const [tee, dress] = ['sample-striped-tee', 'sample-sage-slip-dress'].map(
  (id) => SAMPLE_CLOSET.find((item) => item.id === id)!
);

const run = (state: OutfitsState, ...actions: OutfitsAction[]) => actions.reduce(outfitsReducer, state);

/** One saved outfit, "Coffee", with a tee. */
const withCoffee = run(
  INITIAL_OUTFITS,
  { type: 'place', item: tee },
  { type: 'rename', name: '  Coffee ' },
  { type: 'save' }
);
const coffee = withCoffee.saved[0];

describe('saving', () => {
  it('keeps the outfit with a trimmed name, then starts a new one', () => {
    expect(withCoffee.saved).toEqual([{ id: coffee.id, name: 'Coffee', slots: { top: tee.id } }]);
    expect(withCoffee.draft).toMatchObject({ name: '', slots: {} });
    expect(withCoffee.draft.id).not.toBe(coffee.id);
  });

  it('puts the newest outfit first', () => {
    const state = run(
      withCoffee,
      { type: 'place', item: dress },
      { type: 'rename', name: 'Party' },
      { type: 'save' }
    );
    expect(state.saved.map(({ name }) => name)).toEqual(['Party', 'Coffee']);
  });

  it('refuses an outfit with no name or no items', () => {
    const noName = run(INITIAL_OUTFITS, { type: 'place', item: tee });
    const noItems = run(INITIAL_OUTFITS, { type: 'rename', name: 'Coffee' });
    expect(run(noName, { type: 'save' })).toBe(noName);
    expect(run(noItems, { type: 'save' })).toBe(noItems);
  });
});

describe('editing a saved outfit', () => {
  const editing = run(withCoffee, { type: 'open', id: coffee.id });

  it('opens it in the builder', () => {
    expect(editing.draft).toEqual(coffee);
    expect(isEditing(editing)).toBe(true);
    expect(isEditing(withCoffee)).toBe(false);
  });

  it('leaves the saved copy alone until the changes are saved', () => {
    const changed = run(editing, { type: 'place', item: dress });
    expect(changed.saved).toEqual([coffee]);

    const saved = run(changed, { type: 'save' });
    expect(saved.saved).toEqual([{ ...coffee, slots: { dress: dress.id } }]);
  });

  it('keeps the saved outfit when the builder is cleared', () => {
    const state = run(editing, { type: 'clear' });
    expect(state.saved).toEqual([coffee]);
    expect(state.draft.slots).toEqual({});
    expect(isEditing(state)).toBe(false);
  });

  it('starts fresh when the open outfit is deleted, so saving cannot bring it back', () => {
    const state = run(editing, { type: 'delete', id: coffee.id });
    expect(state.saved).toEqual([]);
    expect(state.draft.id).not.toBe(coffee.id);
    expect(state.draft.slots).toEqual({});
  });
});

it('keeps the outfit in progress when a different one is deleted', () => {
  const building = run(withCoffee, { type: 'place', item: dress });
  expect(run(building, { type: 'delete', id: coffee.id }).draft).toEqual(building.draft);
});

describe('starting from matched items', () => {
  it('begins a new outfit and leaves the saved one alone, even while it is being edited', () => {
    const state = run(withCoffee, { type: 'open', id: coffee.id }, { type: 'start', items: [dress] });
    expect(state.draft).toMatchObject({ name: '', slots: { dress: dress.id } });
    expect(isEditing(state)).toBe(false);
    expect(state.saved).toEqual([coffee]);
    expect(hasUnsavedChanges(state)).toBe(true);
  });

  it('still follows the slot rules', () => {
    const state = run(INITIAL_OUTFITS, { type: 'start', items: [tee, dress] });
    expect(state.draft.slots).toStrictEqual({ dress: dress.id });
  });
});

it('ignores a request to open an outfit that does not exist', () => {
  expect(run(withCoffee, { type: 'open', id: 'missing' })).toBe(withCoffee);
});

it('removes one item, and an emptied outfit cannot be saved', () => {
  const state = run(INITIAL_OUTFITS, { type: 'place', item: tee }, { type: 'remove', slot: 'top' });
  expect(state.draft.slots).toStrictEqual({});

  const named = run(state, { type: 'rename', name: 'Nothing to wear' });
  expect(run(named, { type: 'save' })).toBe(named);
});

describe('hasUnsavedChanges', () => {
  it('is false for an empty builder and an outfit just opened', () => {
    expect(hasUnsavedChanges(INITIAL_OUTFITS)).toBe(false);
    expect(hasUnsavedChanges(run(withCoffee, { type: 'open', id: coffee.id }))).toBe(false);
  });

  it('is true for new pieces, a changed name or a removed piece', () => {
    const editing = run(withCoffee, { type: 'open', id: coffee.id });
    expect(hasUnsavedChanges(run(withCoffee, { type: 'place', item: tee }))).toBe(true);
    expect(hasUnsavedChanges(run(editing, { type: 'rename', name: 'Tea' }))).toBe(true);
    expect(hasUnsavedChanges(run(editing, { type: 'remove', slot: 'top' }))).toBe(true);
  });

  it('is false again when a change is undone', () => {
    const editing = run(withCoffee, { type: 'open', id: coffee.id });
    const undone = run(editing, { type: 'remove', slot: 'top' }, { type: 'place', item: tee });
    expect(hasUnsavedChanges(undone)).toBe(false);
  });
});
