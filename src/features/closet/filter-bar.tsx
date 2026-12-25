import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { ToggleButton } from '@/components/ui/toggle-button';
import { Colors, Fonts, Radius, Spacing, TouchTarget } from '@/constants/theme';

import { toggle } from './filter-clothes';
import type { ClothingColor, Style } from './types';

const SWATCHES: Record<ClothingColor, string> = {
  black: '#242822',
  white: '#FFFFFF',
  cream: '#F1E6CF',
  brown: '#A0703F',
  green: '#4F7A5F',
  pink: '#E9B9BD',
  red: '#7E2F3B',
  blue: '#6C8CAB',
};

const capitalize = (word: string) => word[0].toUpperCase() + word.slice(1);

type FilterBarProps = {
  colorOptions: ClothingColor[];
  styleOptions: Style[];
  colors: ClothingColor[];
  styles: Style[];
  onChangeColors: (colors: ClothingColor[]) => void;
  onChangeStyles: (styles: Style[]) => void;
  onClear: () => void;
};

export function FilterBar(props: FilterBarProps) {
  const [open, setOpen] = useState<'color' | 'style' | null>(null);
  const { colors, styles: chosenStyles } = props;
  const flip = (panel: 'color' | 'style') => setOpen(open === panel ? null : panel);

  return (
    <View style={styles.bar}>
      <View style={styles.row}>
        <Toggle label="Color" count={colors.length} open={open === 'color'} onPress={() => flip('color')} />
        <Toggle
          label="Style"
          count={chosenStyles.length}
          open={open === 'style'}
          onPress={() => flip('style')}
        />
        {colors.length + chosenStyles.length > 0 && (
          <Pressable role="button" onPress={props.onClear} style={styles.clear}>
            <AppText variant="label" style={styles.clearText}>
              Clear filters
            </AppText>
          </Pressable>
        )}
      </View>

      {open === 'color' && (
        <View role="group" aria-label="Color options" style={styles.options}>
          {props.colorOptions.map((color) => (
            <Option
              key={color}
              label={capitalize(color)}
              swatch={SWATCHES[color]}
              checked={colors.includes(color)}
              onPress={() => props.onChangeColors(toggle(colors, color))}
            />
          ))}
        </View>
      )}
      {open === 'style' && (
        <View role="group" aria-label="Style options" style={styles.options}>
          {props.styleOptions.map((style) => (
            <Option
              key={style}
              label={capitalize(style)}
              checked={chosenStyles.includes(style)}
              onPress={() => props.onChangeStyles(toggle(chosenStyles, style))}
            />
          ))}
        </View>
      )}
    </View>
  );
}

type ToggleProps = { label: string; count: number; open: boolean; onPress: () => void };

function Toggle({ label, count, open, onPress }: ToggleProps) {
  return (
    <Pressable
      role="button"
      aria-expanded={open}
      aria-label={count ? `${label} filter, ${count} selected` : `${label} filter`}
      onPress={onPress}
      style={[styles.pill, (open || count > 0) && styles.pillActive]}>
      <AppText variant="label">{count ? `${label} (${count})` : label}</AppText>
      <Icon name="chevron" size={16} flipped={open} />
    </Pressable>
  );
}

type OptionProps = { label: string; swatch?: string; checked: boolean; onPress: () => void };

function Option({ label, swatch, checked, onPress }: OptionProps) {
  return (
    <ToggleButton
      selected={checked}
      aria-label={label}
      onPress={onPress}
      style={[styles.pill, checked && styles.optionChecked]}>
      {checked ? (
        <Icon name="check" size={16} color={Colors.cream} />
      ) : (
        swatch && <View style={[styles.swatch, { backgroundColor: swatch }]} />
      )}
      <AppText variant="label" style={[styles.optionText, checked && styles.optionTextChecked]}>
        {label}
      </AppText>
    </ToggleButton>
  );
}

const styles = StyleSheet.create({
  bar: { paddingHorizontal: Spacing.md, gap: 10 },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: Spacing.sm },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  pill: {
    minHeight: TouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: 14,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.sage,
    backgroundColor: Colors.paper,
  },
  pillActive: { backgroundColor: Colors.pistachio, borderColor: Colors.forest },
  swatch: { width: 16, height: 16, borderRadius: 8, borderWidth: 1, borderColor: Colors.sage },
  optionChecked: { backgroundColor: Colors.forest, borderColor: Colors.forest },
  optionText: { fontFamily: Fonts.medium },
  optionTextChecked: { color: Colors.cream },
  clear: { minHeight: TouchTarget, justifyContent: 'center', paddingHorizontal: Spacing.sm },
  clearText: { color: Colors.forest, textDecorationLine: 'underline' },
});
