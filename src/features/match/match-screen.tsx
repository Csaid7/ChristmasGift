import { type ComponentRef, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Tag } from '@/components/ui/tag';
import { Colors, MaxContentWidth, Radius, Spacing } from '@/constants/theme';

import type { InspirationAnalyzer, InspirationImage } from './analyzer';
import { INSPIRATION_IMAGES } from './inspiration-images';
import { LookPicker } from './look-picker';
import { LookResults } from './look-results';
import { mockAnalyzer } from './mock-analyzer';

export function MatchScreen({ analyzer = mockAnalyzer }: { analyzer?: InspirationAnalyzer }) {
  const [look, setLook] = useState<InspirationImage | null>(null);
  const title = useRef<ComponentRef<typeof View>>(null);
  const hasMoved = useRef(false);

  useEffect(() => {
    // The pressed button is gone after each move, so keyboard focus starts again from the title.
    if (hasMoved.current) {
      title.current?.focus();
    }
  }, [look]);

  const show = (next: InspirationImage | null) => {
    hasMoved.current = true;
    setLook(next);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      {/* The key returns to the top for each look. */}
      <ScrollView key={look?.id ?? 'picker'} contentContainerStyle={styles.content}>
        <ScreenHeader title="Match" accent="Found a look you love?" titleRef={title} />
        <View style={styles.notice}>
          <Tag label="Simulated AI" />
          <AppText variant="caption" style={styles.noticeText}>
            There’s no real AI in this demo. Each picture has a prepared answer, matched with sample clothes.
          </AppText>
        </View>
        {look ? (
          <LookResults
            look={look}
            analyzer={analyzer}
            // The retry button disappears too.
            onRetry={() => title.current?.focus()}
            onLeave={() => show(null)}
          />
        ) : (
          <LookPicker looks={INSPIRATION_IMAGES} onPick={show} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  content: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', paddingBottom: Spacing.xl },
  notice: {
    gap: 6,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    padding: 12,
    borderRadius: Radius.md,
    backgroundColor: Colors.pistachio,
  },
  noticeText: { color: Colors.charcoal },
});
