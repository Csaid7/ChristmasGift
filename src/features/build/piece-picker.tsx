import { type ComponentRef, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { ToggleButton } from '@/components/ui/toggle-button';
import { Colors, Radius, Spacing, TouchTarget, WideBreakpoint } from '@/constants/theme';
import { CATEGORY_LABELS } from '@/features/closet/category-picker';
import { CategoryTile } from '@/features/closet/category-tile';
import { ClothingCard } from '@/features/closet/clothing-card';
import { CATEGORIES, type Category, type ClothingItem } from '@/features/closet/types';
import { conflictHint, itemsInOutfit, type OutfitSlots } from '@/features/outfits/outfit';

type PiecePickerProps = {
  slots: OutfitSlots;
  closet: ClothingItem[];
  onPlace: (item: ClothingItem) => void;
  onRemove: (slot: Category) => void;
};

/** Choose a slot, then the piece that goes in it. */
export function PiecePicker({ slots, closet, onPlace, onRemove }: PiecePickerProps) {
  const [slot, setSlot] = useState<Category>('top');
  const { width } = useWindowDimensions();
  // Between phone and desktop there is one wide column, where three across would be huge.
  const columns = width >= 600 && width < WideBreakpoint ? 5 : 3;
  const selectedTile = useRef<ComponentRef<typeof View>>(null);
  const chosen = itemsInOutfit(slots, closet);
  const current = chosen.find(({ category }) => category === slot);
  const hint = conflictHint(slots, slot, closet);

  return (
    <View style={styles.picker}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        role="group"
        aria-label="Outfit slots"
        contentContainerStyle={styles.tiles}>
        {CATEGORIES.map((category) => (
          <CategoryTile
            key={category}
            ref={category === slot ? selectedTile : undefined}
            category={category}
            label={CATEGORY_LABELS[category]}
            selected={category === slot}
            item={chosen.find((item) => item.category === category)}
            onPress={() => setSlot(category)}
          />
        ))}
      </ScrollView>

      <View style={styles.heading}>
        <AppText variant="subtitle" role="heading">
          {CATEGORY_LABELS[slot]}
        </AppText>
        {current && (
          <Pressable
            role="button"
            aria-label={`Remove ${current.name}`}
            onPress={() => {
              // This button is about to disappear, so hand keyboard focus to the slot.
              selectedTile.current?.focus();
              onRemove(slot);
            }}
            style={styles.remove}>
            <AppText variant="label" style={styles.removeText}>
              Remove
            </AppText>
          </Pressable>
        )}
      </View>

      {hint && <AppText style={styles.hint}>{hint}</AppText>}

      <View role="group" aria-label={CATEGORY_LABELS[slot]} style={styles.grid}>
        {closet
          .filter(({ category }) => category === slot)
          .map((item) => {
            const selected = item.id === current?.id;
            return (
              <ToggleButton
                key={item.id}
                selected={selected}
                aria-label={item.source === 'sample' ? `${item.name}, sample` : item.name}
                onPress={() => (selected ? onRemove(slot) : onPlace(item))}
                style={({ pressed }) => [
                  styles.cell,
                  { width: `${100 / columns}%` },
                  selected && styles.cellSelected, pressed && styles.pressed]}>
                <ClothingCard item={item} />
                {selected && (
                  <View style={styles.check}>
                    <Icon name="check" size={16} color={Colors.cream} />
                  </View>
                )}
              </ToggleButton>
            );
          })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  picker: { gap: Spacing.sm, paddingTop: Spacing.sm },
  tiles: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, gap: 10 },
  heading: {
    minHeight: TouchTarget,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
  },
  remove: { minHeight: TouchTarget, justifyContent: 'center', paddingHorizontal: Spacing.sm },
  removeText: { color: Colors.forest, textDecorationLine: 'underline' },
  hint: { paddingHorizontal: Spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 11 },
  cell: {
    padding: 3,
    paddingBottom: Spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
    borderRadius: Radius.lg,
  },
  cellSelected: { borderColor: Colors.forest },
  pressed: { opacity: 0.7 },
  check: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    padding: Spacing.xs,
    borderRadius: Radius.pill,
    backgroundColor: Colors.forest,
  },
});
