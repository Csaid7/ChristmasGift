import { router } from 'expo-router';
import { type ComponentRef, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TapedCard } from '@/components/taped-card';
import { AppText } from '@/components/ui/app-text';
import { Art } from '@/components/ui/art';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Colors, MaxContentWidth, Spacing } from '@/constants/theme';
import type { Outfit } from '@/features/outfits/outfit';
import { useOutfits } from '@/features/outfits/outfits-context';
import { hasUnsavedChanges } from '@/features/outfits/outfits-reducer';

import { LookbookCard } from './lookbook-card';

type Question = { about: 'delete' | 'replace'; outfit: Outfit };

export function SavedScreen() {
  const { state, dispatch } = useOutfits();
  const [question, setQuestion] = useState<Question | null>(null);
  const [deletedId, setDeletedId] = useState<string | null>(null);
  const title = useRef<ComponentRef<typeof View>>(null);
  const { width } = useWindowDimensions();
  const columns = width >= 600 ? 3 : 2;

  useEffect(() => {
    // The deleted card held keyboard focus, so move it somewhere that still exists.
    if (deletedId) {
      title.current?.focus();
    }
  }, [deletedId]);

  const open = ({ id }: Outfit) => {
    dispatch({ type: 'open', id });
    router.navigate('/build');
  };

  const requestOpen = (outfit: Outfit) => {
    if (outfit.id === state.draft.id) {
      // Already in the builder: go back to it and keep any changes.
      router.navigate('/build');
    } else if (hasUnsavedChanges(state)) {
      setQuestion({ about: 'replace', outfit });
    } else {
      open(outfit);
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Saved" accent="Keep the good ones" titleRef={title} />
        <AppText variant="caption" aria-live="polite" style={styles.note}>
          {state.saved.length === 1 ? '1 demo outfit' : `${state.saved.length} demo outfits`}
        </AppText>

        {state.saved.length > 0 ? (
          <>
            <AppText variant="caption" style={styles.note}>
              Demo outfits use sample clothes. They stay until you close or refresh the app.
            </AppText>
            <View role="list" style={styles.lookbook}>
              {state.saved.map((outfit, index) => (
                <View key={outfit.id} role="listitem" style={[styles.cell, { width: `${100 / columns}%` }]}>
                  <LookbookCard
                    outfit={outfit}
                    tilt={index % 2 === 0 ? 'left' : 'right'}
                    onOpen={() => requestOpen(outfit)}
                    onDelete={() => setQuestion({ about: 'delete', outfit })}
                  />
                </View>
              ))}
            </View>
          </>
        ) : (
          <View style={styles.empty}>
            <TapedCard style={styles.emptyCard}>
              <View style={styles.emptyPhoto}>
                <Art source={require('@/assets/images/art/hanger.svg')} style={styles.hanger} />
              </View>
              <AppText variant="hand" style={styles.emptyCaption}>
                Your first look
              </AppText>
            </TapedCard>
            <AppText variant="subtitle">Your lookbook is waiting</AppText>
            <AppText style={styles.emptyText}>
              Put an outfit together from the sample clothes, give it a name, and it will be taped in here.
            </AppText>
            <Button label="Build an outfit" icon="arrow" onPress={() => router.navigate('/build')} />
          </View>
        )}
      </ScrollView>

      {question?.about === 'delete' && (
        <Dialog
          visible
          title={`Delete “${question.outfit.name}”?`}
          message={
            question.outfit.id === state.draft.id && hasUnsavedChanges(state)
              ? 'This also clears it from Build, including changes you haven’t saved.'
              : 'This takes the outfit out of your lookbook. The clothes stay in the closet.'
          }
          dismissLabel="Keep it"
          onDismiss={() => setQuestion(null)}
          confirm={{
            label: 'Delete outfit',
            onPress: () => {
              dispatch({ type: 'delete', id: question.outfit.id });
              setDeletedId(question.outfit.id);
              setQuestion(null);
            },
          }}
        />
      )}
      {question?.about === 'replace' && (
        <Dialog
          visible
          title="You have an unsaved outfit"
          message={`Opening “${question.outfit.name}” will replace what you’re building now.`}
          dismissLabel="Keep building"
          onDismiss={() => setQuestion(null)}
          confirm={{
            label: 'Open it instead',
            onPress: () => {
              setQuestion(null);
              open(question.outfit);
            },
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  content: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', paddingBottom: Spacing.xl },
  note: { paddingHorizontal: Spacing.md },
  lookbook: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.sm, paddingTop: Spacing.lg },
  cell: { paddingHorizontal: Spacing.sm, paddingBottom: Spacing.xl },
  empty: { alignItems: 'center', gap: Spacing.md, padding: Spacing.lg },
  emptyCard: { width: 200, marginBottom: Spacing.sm, transform: [{ rotate: '-3deg' }] },
  emptyPhoto: {
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.blush,
  },
  hanger: { width: 110, height: 74 },
  emptyCaption: { textAlign: 'center', paddingTop: Spacing.sm },
  emptyText: { maxWidth: 400, textAlign: 'center' },
});
