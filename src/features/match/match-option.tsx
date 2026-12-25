import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { ToggleButton } from '@/components/ui/toggle-button';
import { Colors, Radius, Spacing } from '@/constants/theme';

import type { ScoredItem } from './match-closet';

type MatchOptionProps = { match: ScoredItem; selected: boolean; onPress: () => void };

/** A matching item to pick or leave out, with the reasons it matches. */
export function MatchOption({ match, selected, onPress }: MatchOptionProps) {
  const { item, shared } = match;
  const reasons = `Same ${shared.join(', ')}`;
  const isSample = item.source === 'sample';

  return (
    <ToggleButton
      selected={selected}
      aria-label={[item.name, isSample && 'sample', reasons].filter(Boolean).join(', ')}
      onPress={onPress}
      style={({ pressed }) => [styles.option, selected && styles.selected, pressed && styles.pressed]}>
      <View style={styles.photo}>
        <Image source={item.image} alt="" contentFit="contain" style={styles.image} />
      </View>
      <View style={styles.text}>
        <AppText variant="label">{item.name}</AppText>
        {isSample && <AppText variant="caption">Sample</AppText>}
        <AppText variant="caption">{reasons}</AppText>
      </View>
      <View style={[styles.check, selected && styles.checkSelected]}>
        {selected && <Icon name="check" size={16} color={Colors.cream} />}
      </View>
    </ToggleButton>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: Spacing.sm,
    borderWidth: 2,
    borderColor: Colors.line,
    borderRadius: Radius.md,
  },
  selected: { borderColor: Colors.forest },
  pressed: { opacity: 0.7 },
  photo: {
    width: 76,
    height: 92,
    padding: Spacing.xs,
    borderRadius: Radius.sm,
    backgroundColor: Colors.pistachio,
  },
  image: { width: '100%', height: '100%' },
  text: { flex: 1, gap: 2 },
  check: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.forest,
    borderRadius: Radius.pill,
  },
  checkSelected: { backgroundColor: Colors.forest },
});
