import { Image } from 'expo-image';
import type { ComponentRef, Ref } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { ToggleButton } from '@/components/ui/toggle-button';
import { Colors, Fonts, Radius } from '@/constants/theme';

import type { Category, ClothingItem } from './types';

type CategoryTileProps = {
  /** `null` means every category. */
  category: Category | null;
  label: string;
  selected: boolean;
  onPress: () => void;
  /** An item to show in place of the icon. */
  item?: ClothingItem;
  ref?: Ref<ComponentRef<typeof View>>;
};

export function CategoryTile({ category, label, selected, onPress, item, ref }: CategoryTileProps) {
  return (
    <ToggleButton
      ref={ref}
      selected={selected}
      aria-label={item ? `${label}, ${item.name} chosen` : label}
      onPress={onPress}
      style={({ pressed }) => [styles.option, pressed && styles.pressed]}>
      <View style={[styles.tile, item && styles.tileFilled, selected && styles.tileSelected]}>
        {item ? (
          <Image source={item.image} alt="" contentFit="contain" style={styles.thumbnail} />
        ) : (
          <Icon
            name={category ?? 'all'}
            size={category ? 32 : 26}
            color={selected ? Colors.cream : Colors.forest}
          />
        )}
      </View>
      <AppText variant="caption" style={selected && styles.labelSelected}>
        {label}
      </AppText>
    </ToggleButton>
  );
}

const styles = StyleSheet.create({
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
  tileFilled: { backgroundColor: Colors.pistachio },
  tileSelected: { backgroundColor: Colors.forest, borderColor: Colors.forest },
  thumbnail: { width: 50, height: 54 },
  labelSelected: { color: Colors.forest, fontFamily: Fonts.semibold },
});
