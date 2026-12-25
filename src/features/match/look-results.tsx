import { Image } from 'expo-image';
import { ActivityIndicator, StyleSheet, useWindowDimensions, View } from 'react-native';

import { TapedCard } from '@/components/taped-card';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { stickyColumn } from '@/components/ui/screen';
import { Colors, Spacing, WideBreakpoint } from '@/constants/theme';
import { SAMPLE_CLOSET } from '@/features/closet/sample-closet';

import type { InspirationAnalyzer, InspirationImage } from './analyzer';
import { isMissing, matchCloset, type PieceMatch } from './match-closet';
import { MatchList } from './match-list';
import { useAnalysis } from './use-analysis';

type LookResultsProps = {
  look: InspirationImage;
  analyzer: InspirationAnalyzer;
  onRetry: () => void;
  onLeave: () => void;
};

/** One look, and what the analysis made of it. */
export function LookResults({ look, analyzer, onRetry, onLeave }: LookResultsProps) {
  const { analysis, retry } = useAnalysis(analyzer, look);
  const matches = analysis.status === 'ready' ? matchCloset(analysis.pieces, SAMPLE_CLOSET) : [];
  const isWide = useWindowDimensions().width >= WideBreakpoint;

  return (
    <View style={isWide && styles.columns}>
      <View style={[styles.look, isWide && [styles.lookWide, stickyColumn]]}>
        <TapedCard style={styles.card}>
          <Image source={look.image} alt={look.description} contentFit="cover" style={styles.photo} />
          <AppText variant="hand" style={styles.name}>
            {look.name}
          </AppText>
        </TapedCard>
      </View>

      <View style={isWide && styles.results}>
        {/* Always present, so screen readers notice when its text changes. */}
        <View aria-live="polite">
          {analysis.status === 'loading' && (
            <View style={styles.message}>
              <ActivityIndicator color={Colors.forest} />
              <AppText>Simulating the analysis…</AppText>
            </View>
          )}
          {matches.length > 0 && (
            <AppText variant="label" style={styles.summary}>
              {summarize(matches)}
            </AppText>
          )}
        </View>
        {analysis.status === 'failed' && (
          <View style={styles.message}>
            <AppText variant="subtitle" role="alert">
              That didn’t work
            </AppText>
            <AppText style={styles.centered}>
              We couldn’t read this look, so there’s nothing to show yet.
            </AppText>
            <Button
              label="Try again"
              onPress={() => {
                onRetry();
                retry();
              }}
            />
          </View>
        )}
        {analysis.status === 'ready' &&
          (matches.length > 0 ? (
            <MatchList matches={matches} />
          ) : (
            <View style={styles.message}>
              <AppText variant="subtitle" role="alert">
                No clothing found
              </AppText>
              <AppText style={styles.centered}>There was nothing to match in this one.</AppText>
            </View>
          ))}
        <View style={styles.leave}>
          <Button label="Choose another look" variant="secondary" onPress={onLeave} />
        </View>
      </View>
    </View>
  );
}

/** For example, "5 pieces found: 2 strong matches, 2 with alternatives, 1 missing". */
function summarize(matches: PieceMatch[]): string {
  const strong = matches.filter((match) => match.strong.length > 0).length;
  const missing = matches.filter(isMissing).length;
  const alternatives = matches.length - strong - missing;
  const parts = [
    strong > 0 && count(strong, 'strong match', 'strong matches'),
    alternatives > 0 && `${alternatives} with alternatives`,
    missing > 0 && `${missing} missing`,
  ];
  return `${count(matches.length, 'piece', 'pieces')} found: ${parts.filter(Boolean).join(', ')}`;
}

const count = (number: number, one: string, many: string) => `${number} ${number === 1 ? one : many}`;

const styles = StyleSheet.create({
  columns: { flexDirection: 'row', alignItems: 'flex-start' },
  look: { alignItems: 'center', paddingVertical: Spacing.md },
  lookWide: { width: 340 },
  card: { width: 210, transform: [{ rotate: '-2deg' }] },
  photo: { width: '100%', aspectRatio: 0.75 },
  name: { paddingTop: Spacing.sm, textAlign: 'center' },
  results: { flex: 1 },
  message: { alignItems: 'center', gap: 12, padding: Spacing.lg },
  summary: { paddingHorizontal: Spacing.md, paddingBottom: Spacing.sm },
  centered: { textAlign: 'center' },
  leave: { paddingHorizontal: Spacing.md, paddingTop: 12 },
});
