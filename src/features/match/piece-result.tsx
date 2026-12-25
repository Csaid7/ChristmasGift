import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { Tag } from '@/components/ui/tag';
import { Colors, Radius, Spacing } from '@/constants/theme';
import type { ClothingItem } from '@/features/closet/types';
import type { OutfitSlots } from '@/features/outfits/outfit';

import type { ClothingAttributes } from './attributes';
import { isMissing, type PieceMatch, type ScoredItem } from './match-closet';
import { MatchOption } from './match-option';

type PieceResultProps = {
  match: PieceMatch;
  slots: OutfitSlots;
  /** What choosing one of these would take off. */
  hint?: string;
  onToggle: (item: ClothingItem) => void;
};

/** One piece from the picture, with the clothes that come closest. */
export function PieceResult({ match, slots, hint, onToggle }: PieceResultProps) {
  const { piece, strong, alternatives } = match;

  const group = (label: string, items: ScoredItem[]) =>
    items.length > 0 && (
      <View role="group" aria-label={label} style={styles.group}>
        <Tag label={label} />
        {items.map((option) => (
          <MatchOption
            key={option.item.id}
            match={option}
            selected={slots[option.item.category] === option.item.id}
            onPress={() => onToggle(option.item)}
          />
        ))}
      </View>
    );

  return (
    <View style={styles.card}>
      <View>
        <AppText variant="subtitle" role="heading">
          {capitalize(piece.type ?? piece.category)}
        </AppText>
        <AppText variant="caption">{describe(piece)}</AppText>
      </View>
      {hint && !isMissing(match) && <AppText>{hint}</AppText>}
      {group('Strong match', strong)}
      {group('Alternatives', alternatives)}
      {isMissing(match) && (
        <View style={styles.group}>
          <Tag label="Missing" />
          <View style={styles.missing}>
            <Icon name={piece.category} size={32} />
            <AppText style={styles.missingText}>Nothing in the sample closet comes close.</AppText>
          </View>
        </View>
      )}
    </View>
  );
}

const capitalize = (word: string) => word[0].toUpperCase() + word.slice(1);

const describe = ({ color, pattern, style }: ClothingAttributes) =>
  capitalize([color, pattern, style].filter((value) => value !== null).join(', ') || 'details unclear');

const styles = StyleSheet.create({
  card: {
    gap: 12,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.lg,
    backgroundColor: Colors.paper,
  },
  group: { gap: Spacing.sm },
  missing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.sage,
    borderRadius: Radius.md,
  },
  missingText: { flex: 1 },
});
