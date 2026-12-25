import { SAMPLE_CLOSET } from '@/features/closet/sample-closet';

import { conflictingSlots, itemsInOutfit, outfitErrors, placeItem, removeItem } from '../outfit';

const item = (id: string) => {
  const found = SAMPLE_CLOSET.find((candidate) => candidate.id === `sample-${id}`);
  if (!found) throw new Error(`No sample called ${id}`);
  return found;
};

const separates = {
  top: 'sample-striped-tee',
  bottom: 'sample-wide-jeans',
  shoes: 'sample-mary-janes',
};

describe('placeItem', () => {
  it('puts every sample in the slot that matches its category', () => {
    for (const sample of SAMPLE_CLOSET) {
      expect(placeItem({}, sample)).toEqual({ [sample.category]: sample.id });
    }
  });

  it('replaces the item already in that slot and keeps the rest', () => {
    expect(placeItem(separates, item('bow-blouse'))).toEqual({
      ...separates,
      top: 'sample-bow-blouse',
    });
  });

  it('clears the top and bottom when a dress is chosen', () => {
    expect(placeItem(separates, item('sage-slip-dress'))).toEqual({
      dress: 'sample-sage-slip-dress',
      shoes: 'sample-mary-janes',
    });
  });

  it.each(['striped-tee', 'wide-jeans'])('clears the dress when %s is chosen', (id) => {
    const slots = placeItem({ dress: 'sample-sage-slip-dress', shoes: 'sample-mary-janes' }, item(id));
    expect(slots.dress).toBeUndefined();
    expect(slots.shoes).toBe('sample-mary-janes');
  });

  it('does not change the outfit it was given', () => {
    const before = { ...separates };
    placeItem(before, item('sage-slip-dress'));
    expect(before).toEqual(separates);
  });
});

describe('conflictingSlots', () => {
  it('lists only the filled slots a choice would clear', () => {
    expect(conflictingSlots(separates, 'dress')).toEqual(['top', 'bottom']);
    expect(conflictingSlots({ top: 'sample-striped-tee' }, 'dress')).toEqual(['top']);
    expect(conflictingSlots({ dress: 'sample-sage-slip-dress' }, 'bottom')).toEqual(['dress']);
    expect(conflictingSlots(separates, 'shoes')).toEqual([]);
  });
});

describe('removeItem', () => {
  it('empties one slot', () => {
    // Strict, so a leftover empty key would fail: it would count as a piece when saving.
    expect(removeItem(separates, 'bottom')).toStrictEqual({
      top: 'sample-striped-tee',
      shoes: 'sample-mary-janes',
    });
  });
});

describe('itemsInOutfit', () => {
  it('looks up each item in the closet', () => {
    const items = itemsInOutfit({ shoes: 'sample-mary-janes', top: 'sample-striped-tee' }, SAMPLE_CLOSET);
    expect(items.map(({ name }) => name)).toEqual(['Striped tee', 'Mary Janes']);
  });

  it('leaves a slot empty when its item is no longer in the closet', () => {
    expect(itemsInOutfit({ top: 'deleted' }, SAMPLE_CLOSET)).toEqual([]);
  });
});

describe('outfitErrors', () => {
  it('accepts a name and one item', () => {
    expect(outfitErrors({ id: '1', name: 'Coffee', slots: { top: 'a' } })).toEqual({});
  });

  it.each(['', '   '])('needs a real name, not "%s"', (name) => {
    expect(outfitErrors({ id: '1', name, slots: { top: 'a' } })).toEqual({ name: expect.any(String) });
  });

  it('rejects a name longer than 40 characters', () => {
    const slots = { top: 'a' };
    expect(outfitErrors({ id: '1', name: 'x'.repeat(40), slots })).toEqual({});
    expect(outfitErrors({ id: '1', name: 'x'.repeat(41), slots })).toHaveProperty('name');
  });

  it('needs at least one item', () => {
    expect(outfitErrors({ id: '1', name: 'Coffee', slots: {} })).toEqual({ items: expect.any(String) });
  });
});
