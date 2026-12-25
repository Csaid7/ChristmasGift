import { ScrollView, StyleSheet } from 'react-native';

import { Spacing } from '@/constants/theme';

import { CategoryTile } from './category-tile';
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
      {[null, ...CATEGORIES].map((category) => (
        <CategoryTile
          key={category ?? 'all'}
          category={category}
          label={category ? CATEGORY_LABELS[category] : 'All'}
          selected={category === selected}
          onPress={() => onSelect(category)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, gap: 10 },
});
