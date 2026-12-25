import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import type { Category, ClothingItem } from '@/features/closet/types';

/** An outfit laid out like scrapbook cutouts. Fills the width it is given. */
export function OutfitCollage({ items }: { items: ClothingItem[] }) {
  const has = (category: Category) => items.some((item) => item.category === category);
  // The left side is for outerwear. Without it, move everything over to stay centered.
  const left = has('outerwear') ? 0 : has('shoes') || has('accessory') ? '-15%' : '-4%';

  return (
    <View
      accessible
      role="img"
      aria-label={`Outfit preview: ${items.map(({ name }) => name).join(', ')}`}
      style={[styles.board, { left }]}>
      {items.map((item) => (
        <View key={item.category} style={[styles.piece, places[item.category]]}>
          <Image source={item.image} alt="" contentFit="contain" style={styles.image} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { width: '100%', aspectRatio: 1 },
  piece: { position: 'absolute' },
  image: { width: '100%', height: '100%' },
});

/** Where each slot sits, and which pieces overlap the others. */
const places = StyleSheet.create({
  outerwear: { left: '1%', top: '8%', width: '43%', height: '56%', transform: [{ rotate: '-4deg' }] },
  top: { left: '33%', top: '3%', width: '42%', height: '50%', zIndex: 2 },
  bottom: { left: '34%', top: '47%', width: '41%', height: '51%', zIndex: 1 },
  dress: { left: '27%', top: '8%', width: '54%', height: '84%', zIndex: 1 },
  shoes: { left: '71%', top: '65%', width: '28%', height: '33%', zIndex: 3, transform: [{ rotate: '4deg' }] },
  accessory: { left: '72%', top: '6%', width: '27%', height: '33%', zIndex: 3, transform: [{ rotate: '5deg' }] },
} satisfies Record<Category, object>);
