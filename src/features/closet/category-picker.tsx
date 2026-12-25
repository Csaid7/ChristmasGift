import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { ToggleButton } from '@/components/ui/toggle-button';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';

import { CATEGORIES, type Category } from './types';

export const CATEGORY_LABELS: Record<Category, string> = {
  top: 'Tops',
  bottom: 'Bottoms',
  dress: 'Dresses',
  shoes: 'Shoes',
  outerwear: 'Outerwear',
  accessory: 'Accessories',
};

type CategoryPickerProps = {
  selected: Category | null;
  onSelect: (category: Category | null) => void;
};

export function CategoryPicker({ selected, onSelect }: CategoryPickerProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      role="group"
      aria-label="Category"
      contentContainerStyle={styles.row}>
      {[null, ...CATEGORIES].map((category) => {
        const isSelected = category === selected;
        const label = category ? CATEGORY_LABELS[category] : 'All';
        return (
          <ToggleButton
            key={label}
            selected={isSelected}
            aria-label={label}
            onPress={() => onSelect(category)}
            style={({ pressed }) => [styles.option, pressed && styles.pressed]}>
            <View style={[styles.tile, isSelected && styles.tileSelected]}>
              <Icon
                name={category ?? 'all'}
                size={category ? 32 : 26}
                color={isSelected ? Colors.cream : Colors.forest}
              />
            </View>
            <AppText variant="caption" style={isSelected && styles.labelSelected}>
              {label}
            </AppText>
          </ToggleButton>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, gap: 10 },
  option: { minWidth: 66, alignItems: 'center', gap: 6 },
  pressed: { opacity: 0.7 },
  tile: {
    width: 62,
    height: 62,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: Colors.paper,
  },
  tileSelected: { backgroundColor: Colors.forest, borderColor: Colors.forest },
  labelSelected: { color: Colors.forest, fontFamily: Fonts.semibold },
});
