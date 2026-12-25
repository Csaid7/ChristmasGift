import { StyleSheet, View } from 'react-native';

import { PlaceholderScreen } from '@/components/placeholder-screen';
import { TapedCard } from '@/components/taped-card';
import { AppText } from '@/components/ui/app-text';
import { Art } from '@/components/ui/art';
import { Colors } from '@/constants/theme';

export function MatchScreen() {
  return (
    <PlaceholderScreen
      title="Match"
      accent="Found a look you love?"
      message="Soon you’ll add an inspiration photo and see which of your own clothes get you there, plus anything that’s missing.">
      <View aria-hidden style={styles.scene}>
        <TapedCard style={styles.card}>
          <View style={styles.photo}>
            <Art source={require('@/assets/images/samples/bow-blouse.svg')} style={styles.blouse} />
            <Art source={require('@/assets/images/samples/plaid-skirt.svg')} style={styles.skirt} />
            <Art source={require('@/assets/images/samples/tall-boots.svg')} style={styles.boots} />
            <Art source={require('@/assets/images/samples/forest-beret.svg')} style={styles.beret} />
          </View>
          <AppText variant="hand" style={styles.caption}>
            sample inspiration
          </AppText>
        </TapedCard>
        <Art source={require('@/assets/images/art/sparks.svg')} style={styles.sparks} />
      </View>
    </PlaceholderScreen>
  );
}

const styles = StyleSheet.create({
  scene: { alignItems: 'center', paddingVertical: 12 },
  card: { width: 236, transform: [{ rotate: '-3deg' }] },
  photo: { height: 236, backgroundColor: Colors.pistachio },
  blouse: { position: 'absolute', left: 6, top: 4, width: 116, height: 139 },
  skirt: { position: 'absolute', left: 12, top: 100, width: 112, height: 134 },
  boots: { position: 'absolute', right: 2, bottom: 6, width: 100, height: 120 },
  beret: { position: 'absolute', right: 8, top: 0, width: 86, height: 104 },
  caption: { textAlign: 'center', paddingTop: 6 },
  sparks: { position: 'absolute', left: '50%', marginLeft: 118, top: 0, width: 34, height: 34 },
});
