import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Art } from '@/components/ui/art';
import { Colors } from '@/constants/theme';

const hanger = require('@/assets/images/art/hanger.svg');

const hanging = [
  { left: '1%', turn: '-3deg', source: require('@/assets/images/samples/pink-cardigan.svg') },
  { left: '63%', turn: '3deg', source: require('@/assets/images/samples/plaid-blazer.svg') },
  { left: '31%', turn: '0deg', source: require('@/assets/images/samples/velvet-party-dress.svg') },
] as const;

/** The welcome illustration. Garments scale with the scene; the gift tag keeps a readable size. */
export function ClothesRail() {
  return (
    <View aria-hidden style={styles.scene}>
      <Art source={require('@/assets/images/art/rail.svg')} style={styles.rail} />
      {hanging.map(({ left, turn, source }) => (
        <View key={left} style={[styles.garment, { left, transform: [{ rotate: turn }] }]}>
          <Art source={hanger} style={styles.hanger} />
          <Art source={source} style={styles.clothes} />
        </View>
      ))}
      <Art source={require('@/assets/images/samples/pink-shoulder-bag.svg')} style={styles.bag} />
      <Art source={require('@/assets/images/samples/mary-janes.svg')} style={styles.shoes} />
      <View style={styles.giftTag}>
        <View style={styles.tagHole} />
        <AppText variant="hand" style={styles.tagText}>
          Merry Christmas
        </AppText>
          <Art source={require('@/assets/images/art/holly.svg')} style={styles.holly} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: { height: '100%', aspectRatio: 1.12, maxWidth: '100%' },
  rail: { position: 'absolute', top: '4%', left: '2%', width: '96%', height: '12%' },
  garment: { position: 'absolute', top: '6%', width: '36%', height: '62%' },
  hanger: { position: 'absolute', top: 0, left: '16%', width: '68%', height: '24%' },
  clothes: { position: 'absolute', top: '-3%', width: '100%', height: '93%' },
  bag: {
    position: 'absolute',
    left: '7%',
    bottom: '3%',
    width: '26%',
    height: '36%',
    transform: [{ rotate: '-7deg' }],
  },
  shoes: {
    position: 'absolute',
    right: '1%',
    bottom: '2%',
    width: '29%',
    height: '38%',
    transform: [{ rotate: '5deg' }],
  },
  giftTag: {
    position: 'absolute',
    left: '31%',
    bottom: '6%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingLeft: 9,
    paddingRight: 13,
    paddingVertical: 5,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: Colors.cream,
    transform: [{ rotate: '-5deg' }],
  },
  tagHole: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.forest },
  tagText: { fontSize: 16, lineHeight: 24 },
  holly: { position: 'absolute', right: -12, top: -25, width: 56, height: 42 },
});
