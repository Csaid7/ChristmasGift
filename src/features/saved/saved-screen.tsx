import { StyleSheet, View } from 'react-native';

import { PlaceholderScreen } from '@/components/placeholder-screen';
import { TapedCard } from '@/components/taped-card';
import { AppText } from '@/components/ui/app-text';
import { Art } from '@/components/ui/art';
import { Colors } from '@/constants/theme';

export function SavedScreen() {
  return (
    <PlaceholderScreen
      title="Saved"
      accent="Keep the good ones"
      message="Soon your favorite outfits will live here with names you choose, ready for the next time you need them.">
      <View aria-hidden style={styles.scene}>
        <TapedCard style={styles.left}>
          <View style={styles.photo}>
            <Art source={require('@/assets/images/samples/striped-tee.svg')} style={styles.upper} />
            <Art source={require('@/assets/images/samples/wide-jeans.svg')} style={styles.lower} />
          </View>
          <AppText variant="hand" style={styles.caption}>
            Sunday coffee
          </AppText>
          <AppText variant="caption" style={styles.sample}>
            Sample outfit
          </AppText>
        </TapedCard>
        <TapedCard style={styles.right}>
          <View style={[styles.photo, styles.photoPink]}>
            <Art source={require('@/assets/images/samples/velvet-party-dress.svg')} style={styles.dress} />
            <Art source={require('@/assets/images/samples/pearl-necklace.svg')} style={styles.pearls} />
          </View>
          <AppText variant="hand" style={styles.caption}>
            Holiday party
          </AppText>
          <AppText variant="caption" style={styles.sample}>
            Sample outfit
          </AppText>
        </TapedCard>
      </View>
    </PlaceholderScreen>
  );
}

const styles = StyleSheet.create({
  scene: { flexDirection: 'row', justifyContent: 'center', gap: 14, paddingVertical: 16 },
  left: { flex: 1, maxWidth: 190, transform: [{ rotate: '-3deg' }] },
  right: { flex: 1, maxWidth: 190, marginTop: 22, transform: [{ rotate: '2.5deg' }] },
  photo: { height: 200, overflow: 'hidden', backgroundColor: Colors.pistachio },
  photoPink: { backgroundColor: Colors.blush },
  upper: { position: 'absolute', left: '3%', top: 2, width: '66%', height: 118 },
  lower: { position: 'absolute', right: '1%', bottom: 4, width: '62%', height: 122 },
  dress: { position: 'absolute', left: '2%', bottom: 4, width: '80%', height: 168 },
  pearls: { position: 'absolute', right: '3%', top: 4, width: '34%', height: 72 },
  sample: { textAlign: 'center' },
  caption: { fontSize: 18, lineHeight: 26, textAlign: 'center', paddingTop: 6 },
});
