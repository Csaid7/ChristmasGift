import { Image } from 'expo-image';
import { router, useIsFocused } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Art } from '@/components/ui/art';
import { Button } from '@/components/ui/button';
import { Colors, Fonts, Spacing, WideBreakpoint } from '@/constants/theme';
import { useSafeArea } from '@/hooks/use-safe-area';

import { ClothesRail } from './clothes-rail';

export function WelcomeScreen() {
  const { width, height } = useWindowDimensions();
  const safe = useSafeArea();
  const isFocused = useIsFocused();
  const isWide = width >= WideBreakpoint;
  const sceneHeight = isWide
    ? Math.min(560, width * 0.4)
    : Math.min(Math.max(height * 0.42, 250), 400, width * 0.86);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, isWide && styles.contentWide]}>
      {/* The clock and battery sit on the dark green panel. */}
      {isFocused && <StatusBar style="light" />}
      <View style={[
          styles.panel,
          {
            paddingTop: safe('top', Spacing.md),
            paddingLeft: safe('left', Spacing.sm),
            // On wide windows the text is on the right-hand side instead.
            paddingRight: isWide ? Spacing.sm : safe('right', Spacing.sm),
          },
          isWide && styles.panelWide,
        ]}>
        <View style={{ height: sceneHeight }}>
          <ClothesRail />
        </View>
        {!isWide && (
          <Image
            source={require('@/assets/images/art/torn-edge.svg')}
            alt=""
            contentFit="fill"
            style={styles.tornEdge}
          />
        )}
      </View>

      <View style={[
          styles.copy,
          isWide && styles.copyWide,
          { paddingBottom: safe('bottom', Spacing.lg) },
          isWide && { paddingRight: safe('right', Spacing.xxl) },
        ]}>
        <View style={styles.titleBox}>
          <Art source={require('@/assets/images/art/sparks.svg')} style={styles.sparks} />
          <AppText variant="title" style={styles.title}>
            {'Laylah’s\nCloset'}
          </AppText>
        </View>
        <View style={styles.subtitle}>
          <AppText variant="hand" style={styles.subtitleText}>
            Your closet. Endless possibilities.
          </AppText>
          <Art source={require('@/assets/images/art/underline.svg')} style={styles.underline} />
        </View>
        <AppText style={styles.message}>A little something to make getting dressed more magical.</AppText>
        <Button label="Explore my closet" icon="arrow" onPress={() => router.navigate('/closet')} />
        <AppText variant="caption" style={styles.footer}>
          Made with love ♡
        </AppText>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  content: { flexGrow: 1 },
  contentWide: { flexDirection: 'row' },
  panel: {
    alignItems: 'center',
    paddingBottom: Spacing.xl,
    backgroundColor: Colors.forest,
  },
  panelWide: { flex: 1.15, justifyContent: 'center' },
  tornEdge: { position: 'absolute', left: 0, right: 0, bottom: -1, height: 22 },
  copy: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  copyWide: { flex: 1, maxWidth: 560, paddingHorizontal: Spacing.xxl },
  titleBox: { alignSelf: 'flex-start' },
  title: { fontSize: 60, lineHeight: 61 },
  sparks: { position: 'absolute', right: -44, top: -4, width: 34, height: 34 },
  subtitle: { alignSelf: 'flex-start', marginTop: 10 },
  subtitleText: { fontSize: 22, lineHeight: 32 },
  underline: { height: 14, marginTop: -4 },
  message: { marginTop: 12, marginBottom: 20, fontFamily: Fonts.body, color: Colors.muted },
  footer: { marginTop: Spacing.md, textAlign: 'center' },
});
