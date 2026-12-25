import { StyleSheet, View } from 'react-native';

import { PlaceholderScreen } from '@/components/placeholder-screen';
import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { Colors, Radius } from '@/constants/theme';

const slots = [
  { icon: 'top', label: 'Top' },
  { icon: 'bottom', label: 'Bottom' },
  { icon: 'dress', label: 'Dress' },
  { icon: 'outerwear', label: 'Outerwear' },
  { icon: 'shoes', label: 'Shoes' },
  { icon: 'accessory', label: 'Accessory' },
] as const;

export function BuildScreen() {
  return (
    <PlaceholderScreen
      title="Build"
      accent="Mix, swap, repeat"
      message="Soon you’ll put outfits together here, one piece at a time, and swap anything that isn’t quite right.">
      <View aria-hidden style={styles.board}>
        {slots.map(({ icon, label }) => (
          <View key={label} style={styles.cell}>
            <View style={styles.slot}>
              <Icon name={icon} size={38} />
              <AppText variant="caption">{label}</AppText>
            </View>
          </View>
        ))}
      </View>
    </PlaceholderScreen>
  );
}

const styles = StyleSheet.create({
  board: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 6,
    borderRadius: Radius.lg,
    backgroundColor: Colors.pistachio,
  },
  cell: { width: `${100 / 3}%`, padding: 6 },
  slot: {
    aspectRatio: 0.86,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.forest,
  },
});
