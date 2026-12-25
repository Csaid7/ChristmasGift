import { router } from 'expo-router';
import { type ComponentRef, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, type TextInput, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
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
  const [cleared, setCleared] = useState(false);
  // A new key gives each outfit a fresh builder: scrolled to the top, with no old messages.
  return (
    <Builder
      key={state.draft.id}
      focusTitle={cleared}
      onSaved={() => setCleared(false)}
      onCleared={() => setCleared(true)}
    />
  );
}

type BuilderProps = {
  /** After clearing, the pressed button is gone, so keyboard focus starts from the title. */
  focusTitle: boolean;
  onSaved: () => void;
  onCleared: () => void;
};

function Builder({ focusTitle, onSaved, onCleared }: BuilderProps) {
  const { state, dispatch } = useOutfits();
  const [triedToSave, setTriedToSave] = useState(false);
  const [confirmingDiscard, setConfirmingDiscard] = useState(false);
  const title = useRef<ComponentRef<typeof View>>(null);
  const nameInput = useRef<ComponentRef<typeof TextInput>>(null);
  const isWide = useWindowDimensions().width >= WideBreakpoint;

  const { draft } = state;
  const editing = isEditing(state);
  const unsaved = hasUnsavedChanges(state);
  const items = itemsInOutfit(draft.slots, SAMPLE_CLOSET);
  const errors = outfitErrors(draft);

  useEffect(() => {
    if (focusTitle) {
      title.current?.focus();
    }
  }, [focusTitle]);

  const clear = () => {
    dispatch({ type: 'clear' });
    onCleared();
  };

  const save = () => {
    if (errors.items || errors.name) {
      setTriedToSave(true);
      if (!errors.items) {
        nameInput.current?.focus();
      }
      return;
    }
    dispatch({ type: 'save' });
    onSaved();
    router.navigate('/saved');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}>
        <ScreenHeader title="Build" accent="Mix, swap, repeat" titleRef={title} />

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
                ref={nameInput}
                value={draft.name}
                onChange={(name) => dispatch({ type: 'rename', name })}
                onSubmit={save}
                error={triedToSave ? errors.name : undefined}
              />
              {triedToSave && errors.items && <AppText variant="label" role="alert">{errors.items}</AppText>}
              <Button label={editing ? 'Save changes' : 'Save outfit'} icon="saved" onPress={save} />
              {(editing || unsaved) && (
                <Button
                  label={editing ? 'Stop editing' : 'Clear outfit'}
                  variant="secondary"
                  onPress={() => (editing && unsaved ? setConfirmingDiscard(true) : clear())}
                />
              )}
              <AppText variant="caption">
                Demo outfits use sample clothes. They stay until you close or refresh the app.
              </AppText>
            </View>
          </View>
        </View>
      </ScrollView>

      <Dialog
        visible={confirmingDiscard}
        title="Discard your changes?"
        message="The saved outfit will stay the way it was."
        dismissLabel="Keep editing"
        onDismiss={() => setConfirmingDiscard(false)}
        confirm={{ label: 'Discard changes', onPress: clear }}
      />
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
