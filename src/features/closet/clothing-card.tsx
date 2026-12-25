import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors, Fonts, Radius } from '@/constants/theme';

import type { ClothingItem } from './types';

export function ClothingCard({ item }: { item: ClothingItem }) {
  return (
    <View style={styles.card}>
      <View style={styles.frame}>
        <Image source={item.image} alt="" contentFit="contain" style={styles.image} />
        {item.source === 'sample' && <AppText style={styles.badge}>Sample</AppText>}
      </View>
      <AppText variant="caption" style={styles.name}>
        {item.name}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 6 },
  frame: {
    aspectRatio: 0.8,
    paddingHorizontal: 6,
    paddingTop: 4,
    paddingBottom: 20,
    borderRadius: Radius.md,
    backgroundColor: Colors.pistachio,
  },
  image: { flex: 1 },
  badge: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 5,
    textAlign: 'center',
    fontFamily: Fonts.medium,
    fontSize: 12,
    lineHeight: 15,
    color: Colors.muted,
  },
  name: { color: Colors.charcoal, textAlign: 'center' },
});
