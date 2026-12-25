import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Spacing } from '@/constants/theme';
import { SAMPLE_CLOSET } from '@/features/closet/sample-closet';
import type { ClothingItem } from '@/features/closet/types';
import { conflictHint, itemsInOutfit, placeItem, removeItem } from '@/features/outfits/outfit';
import { useOutfits } from '@/features/outfits/outfits-context';
import { hasUnsavedChanges } from '@/features/outfits/outfits-reducer';

import { isMissing, type PieceMatch, strongestOutfit } from './match-closet';
import { PieceResult } from './piece-result';

/** The sample closet's answer to a look, and the pieces chosen for Build. */
export function MatchList({ matches }: { matches: PieceMatch[] }) {
  const { state, dispatch } = useOutfits();
  const [slots, setSlots] = useState(() => strongestOutfit(matches));
  const [triedToSend, setTriedToSend] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const chosen = itemsInOutfit(slots, SAMPLE_CLOSET);
  const canSend = matches.some((match) => !isMissing(match));

  const toggle = (item: ClothingItem) =>
    setSlots(slots[item.category] === item.id ? removeItem(slots, item.category) : placeItem(slots, item));

  const send = () => {
    setConfirming(false);
    dispatch({ type: 'start', items: chosen });
    router.navigate('/build');
  };

  const requestSend = () => {
    if (chosen.length === 0) {
      setTriedToSend(true);
    } else if (hasUnsavedChanges(state)) {
      setConfirming(true);
    } else {
      send();
    }
  };

  return (
    <View style={styles.list}>
      {canSend && (
        <AppText>
          {matches.some(({ strong }) => strong.length > 0)
            ? 'The best strong matches are already picked. Tap any piece to add it or take it out.'
            : 'Nothing is a strong match, but these come close. Tap any piece to add it.'}
        </AppText>
      )}

      {matches.map((match, index) => (
        <PieceResult
          key={index}
          match={match}
          slots={slots}
          hint={conflictHint(slots, match.piece.category, SAMPLE_CLOSET)}
          onToggle={toggle}
        />
      ))}

      {canSend && (
        <>
          {triedToSend && chosen.length === 0 && (
            <AppText variant="label" role="alert">
              Choose at least one piece first.
            </AppText>
          )}
          <Button label={sendLabel(chosen.length)} icon="build" onPress={requestSend} />
        </>
      )}

      <Dialog
        visible={confirming}
        title="You have an unsaved outfit"
        message="Sending these pieces will replace what you’re building now."
        dismissLabel="Keep building"
        onDismiss={() => setConfirming(false)}
        confirm={{ label: 'Replace it', onPress: send }}
      />
    </View>
  );
}

const sendLabel = (chosen: number) =>
  chosen === 0 ? 'Send to Build' : `Send ${chosen} ${chosen === 1 ? 'piece' : 'pieces'} to Build`;

const styles = StyleSheet.create({
  list: { gap: Spacing.md, paddingHorizontal: Spacing.md },
});
