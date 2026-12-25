import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Art } from '@/components/ui/art';
import { Colors, Radius, Spacing, WideBreakpoint } from '@/constants/theme';
import type { ClothingItem } from '@/features/closet/types';
import { OutfitCollage } from '@/features/outfits/outfit-collage';
import { useAppHeight } from '@/hooks/use-app-height';

/** The outfit on a wardrobe-computer screen. */
export function OutfitPreview({ items, title }: { items: ClothingItem[]; title: string }) {
  const { width } = useWindowDimensions();
  const height = useAppHeight();
  // On phones, stay short enough that the clothes below are in view.
  const maxWidth = width >= WideBreakpoint ? 430 : Math.min(430, Math.max(240, height * 0.4));
  // Square, like the collage, but free to grow when the text needs more room.
  const minHeight = maxWidth - 2 * (Spacing.md + Spacing.sm + 2);
  const count = items.length === 1 ? '1 sample piece' : `${items.length} sample pieces`;

  return (
    <View style={[styles.window, { maxWidth }]}>
      <View style={styles.bar}>
        <AppText variant="label" style={styles.barText}>
          {title}
        </AppText>
        <AppText variant="caption" aria-live="polite" style={styles.barText}>
          {count}
        </AppText>
      </View>
      <View style={styles.board}>
        {items.length > 0 ? (
          <OutfitCollage items={items} />
        ) : (
          <View style={[styles.empty, { minHeight }]}>
            <Art source={require('@/assets/images/art/hanger.svg')} style={styles.hanger} />
            <AppText variant="subtitle" style={styles.emptyText}>
              Pick a piece to begin
            </AppText>
            <AppText style={styles.emptyText}>Start with a top, or go straight for a dress.</AppText>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  window: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  bar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopLeftRadius: Radius.md,
    borderTopRightRadius: Radius.md,
    backgroundColor: Colors.forest,
  },
  barText: { color: Colors.cream },
  board: {
    padding: Spacing.sm,
    borderWidth: 2,
    borderTopWidth: 0,
    borderColor: Colors.forest,
    borderBottomLeftRadius: Radius.md,
    borderBottomRightRadius: Radius.md,
    backgroundColor: Colors.pistachio,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    padding: Spacing.md,
  },
  emptyText: { textAlign: 'center' },
  hanger: { width: 96, height: 64 },
});
