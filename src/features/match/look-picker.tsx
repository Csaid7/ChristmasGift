import { Image } from 'expo-image';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { TapedCard } from '@/components/taped-card';
import { AppText } from '@/components/ui/app-text';
import { Spacing } from '@/constants/theme';

import type { InspirationImage } from './analyzer';

type LookPickerProps = {
  looks: readonly InspirationImage[];
  onPick: (look: InspirationImage) => void;
};

export function LookPicker({ looks, onPick }: LookPickerProps) {
  const columns = useWindowDimensions().width >= 600 ? 4 : 2;

  return (
    <>
      <View style={styles.heading}>
        <AppText variant="subtitle" role="heading">
          Pick a look to match
        </AppText>
      </View>
      <View style={styles.grid}>
        {looks.map((look, index) => (
          <Pressable
            key={look.id}
            role="button"
            aria-label={`${look.name}. ${look.description}`}
            onPress={() => onPick(look)}
            style={({ pressed }) => [styles.cell, { width: `${100 / columns}%` }, pressed && styles.pressed]}>
            <TapedCard style={index % 2 === 0 ? styles.left : styles.right}>
              <Image source={look.image} alt="" contentFit="cover" style={styles.photo} />
              <AppText variant="hand" style={styles.name}>
                {look.name}
              </AppText>
            </TapedCard>
          </Pressable>
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  heading: { paddingHorizontal: Spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.sm, paddingTop: Spacing.md },
  cell: { padding: Spacing.sm, paddingBottom: Spacing.md },
  pressed: { opacity: 0.8 },
  left: { transform: [{ rotate: '-1.5deg' }] },
  right: { transform: [{ rotate: '1.5deg' }] },
  photo: { width: '100%', aspectRatio: 0.75 },
  name: { paddingTop: Spacing.sm, fontSize: 19, lineHeight: 26, textAlign: 'center' },
});
