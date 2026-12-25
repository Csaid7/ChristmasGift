import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Colors, MaxContentWidth, Spacing, WideBreakpoint } from '@/constants/theme';
import { SAMPLE_CLOSET } from '@/features/closet/sample-closet';
import { itemsInOutfit, outfitErrors } from '@/features/outfits/outfit';
import { useOutfits } from '@/features/outfits/outfits-context';
import { hasUnsavedChanges, isEditing } from '@/features/outfits/outfits-reducer';

import { NameField } from './name-field';
import { OutfitPreview } from './outfit-preview';
import { PiecePicker } from './piece-picker';

export function BuildScreen() {
  const { state } = useOutfits();
  // A new key gives each outfit a fresh builder: scrolled to the top, with no old messages.
  return <Builder key={state.draft.id} />;
}

function Builder() {
  const { state, dispatch } = useOutfits();
  const [triedToSave, setTriedToSave] = useState(false);
  const isWide = useWindowDimensions().width >= WideBreakpoint;

  const { draft } = state;
  const editing = isEditing(state);
  const items = itemsInOutfit(draft.slots, SAMPLE_CLOSET);
  const errors = outfitErrors(draft);

  const save = () => {
    if (errors.items || errors.name) {
      setTriedToSave(true);
      return;
    }
    dispatch({ type: 'save' });
    router.navigate('/saved');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}>
        <ScreenHeader title="Build" accent="Mix, swap, repeat" />

        <View style={isWide && styles.columns}>
          <View style={isWide && styles.previewColumn}>
            <OutfitPreview items={items} title={editing ? 'Editing a saved outfit' : 'Today’s outfit'} />
          </View>

          <View style={isWide && styles.controlsColumn}>
            <PiecePicker
              slots={draft.slots}
              closet={SAMPLE_CLOSET}
              onPlace={(item) => dispatch({ type: 'place', item })}
              onRemove={(slot) => dispatch({ type: 'remove', slot })}
            />

            <View style={styles.save}>
              <NameField
                value={draft.name}
                onChange={(name) => dispatch({ type: 'rename', name })}
                onSubmit={save}
                error={triedToSave ? errors.name : undefined}
              />
              {triedToSave && errors.items && <AppText variant="label" role="alert">{errors.items}</AppText>}
              <Button label={editing ? 'Save changes' : 'Save outfit'} icon="saved" onPress={save} />
              {(editing || hasUnsavedChanges(state)) && (
                <Button
                  label={editing ? 'Stop editing' : 'Clear outfit'}
                  variant="secondary"
                  onPress={() => dispatch({ type: 'clear' })}
                />
              )}
              <AppText variant="caption">
                Demo outfits use sample clothes. They stay until you close or refresh the app.
              </AppText>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  content: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', paddingBottom: Spacing.xl },
  columns: { flexDirection: 'row', alignItems: 'flex-start' },
  previewColumn: { flex: 1 },
  controlsColumn: { flex: 1 },
  save: { paddingHorizontal: Spacing.md, paddingTop: Spacing.lg, gap: 12 },
});
