import { Pressable, StyleSheet, View } from 'react-native';

import { TapedCard } from '@/components/taped-card';
import { AppText } from '@/components/ui/app-text';
import { Colors, Spacing, TouchTarget } from '@/constants/theme';
import { SAMPLE_CLOSET } from '@/features/closet/sample-closet';
import { itemsInOutfit, type Outfit } from '@/features/outfits/outfit';
import { OutfitCollage } from '@/features/outfits/outfit-collage';

type LookbookCardProps = {
  outfit: Outfit;
  tilt: 'left' | 'right';
  onOpen: () => void;
  onDelete: () => void;
};

export function LookbookCard({ outfit, tilt, onOpen, onDelete }: LookbookCardProps) {
  return (
    <TapedCard style={styles[tilt]}>
      <View style={[styles.photo, tilt === 'right' && styles.photoPink]}>
        <OutfitCollage items={itemsInOutfit(outfit.slots, SAMPLE_CLOSET)} />
      </View>
      <AppText variant="hand" style={styles.name}>
        {outfit.name}
      </AppText>
      <AppText variant="caption" style={styles.sample}>
        Sample outfit
      </AppText>
      <View style={styles.actions}>
        <Action label="Open" outfit={outfit} onPress={onOpen} />
        <Action label="Delete" outfit={outfit} onPress={onDelete} />
      </View>
    </TapedCard>
  );
}

function Action({ label, outfit, onPress }: { label: string; outfit: Outfit; onPress: () => void }) {
  return (
    <Pressable
      role="button"
      aria-label={`${label} ${outfit.name}`}
      onPress={onPress}
      style={({ pressed }) => [styles.action, pressed && styles.pressed]}>
      <AppText variant="label" style={styles.actionText}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  left: { transform: [{ rotate: '-1.5deg' }] },
  right: { transform: [{ rotate: '1.5deg' }] },
  photo: { padding: Spacing.xs, backgroundColor: Colors.pistachio },
  photoPink: { backgroundColor: Colors.blush },
  name: { paddingTop: Spacing.sm, fontSize: 18, lineHeight: 26, textAlign: 'center' },
  sample: { textAlign: 'center' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  action: {
    minWidth: TouchTarget,
    minHeight: TouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.sm,
  },
  pressed: { opacity: 0.7 },
  actionText: { color: Colors.forest, textDecorationLine: 'underline' },
});
