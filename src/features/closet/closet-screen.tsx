import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { NoticeDialog } from '@/components/ui/notice-dialog';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Colors, MaxContentWidth, Radius, Spacing, WideBreakpoint } from '@/constants/theme';

import { CategoryPicker } from './category-picker';
import { ClothingCard } from './clothing-card';
import { FilterBar } from './filter-bar';
import { filterClothes, NO_FILTERS, valuesInCloset } from './filter-clothes';
import { SAMPLE_CLOSET } from './sample-closet';
import { COLORS, STYLES } from './types';

const colorOptions = valuesInCloset(SAMPLE_CLOSET, 'color', COLORS);
const styleOptions = valuesInCloset(SAMPLE_CLOSET, 'style', STYLES);

export function ClosetScreen() {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [showAddNotice, setShowAddNotice] = useState(false);
  const { width } = useWindowDimensions();
  const columns = width >= WideBreakpoint ? 6 : width >= 600 ? 4 : 3;
  const items = filterClothes(SAMPLE_CLOSET, filters);

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Closet" accent="Sample clothes to play with" />

        <View style={styles.controls}>
          <CategoryPicker
            selected={filters.category}
            onSelect={(category) => setFilters({ ...filters, category })}
          />
          <FilterBar
            colorOptions={colorOptions}
            styleOptions={styleOptions}
            colors={filters.colors}
            styles={filters.styles}
            onChangeColors={(colors) => setFilters({ ...filters, colors })}
            onChangeStyles={(chosen) => setFilters({ ...filters, styles: chosen })}
            onClear={() => setFilters({ ...filters, colors: [], styles: [] })}
          />
        </View>

        <AppText variant="caption" aria-live="polite" style={styles.count}>
          {items.length === 1 ? '1 sample piece' : `${items.length} sample pieces`}
        </AppText>

        {items.length > 0 ? (
          <View role="list" style={styles.grid}>
            {items.map((item) => (
              <View key={item.id} role="listitem" style={[styles.cell, { width: `${100 / columns}%` }]}>
                <ClothingCard item={item} />
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.empty}>
            <AppText variant="subtitle">Nothing matches that mix</AppText>
            <AppText style={styles.emptyText}>Try another category, or start fresh.</AppText>
            <Button label="Show everything" onPress={() => setFilters(NO_FILTERS)} />
          </View>
        )}
      </ScrollView>

      <View style={styles.addArea}>
        <Pressable
          role="button"
          aria-label="Add clothing"
          onPress={() => setShowAddNotice(true)}
          style={({ pressed }) => [styles.add, pressed && styles.addPressed]}>
          <Icon name="plus" size={26} color={Colors.cream} />
        </Pressable>
      </View>

      <NoticeDialog
        visible={showAddNotice}
        title="Your own clothes are coming soon"
        message="Adding photos isn't ready yet. For now, this closet is filled with sample clothes so you can look around. Your own pieces will get a private closet."
        dismissLabel="Got it"
        onDismiss={() => setShowAddNotice(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    // Leaves room for the add button below the last row.
    paddingBottom: 96,
  },
  controls: { gap: 12, paddingVertical: Spacing.sm },
  count: { paddingHorizontal: Spacing.md, paddingTop: Spacing.xs, paddingBottom: Spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 11 },
  cell: { paddingHorizontal: 5, paddingBottom: 14 },
  empty: { padding: Spacing.lg, gap: 12, alignItems: 'center' },
  emptyText: { textAlign: 'center' },
  addArea: {
    position: 'absolute',
    bottom: Spacing.md,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.md,
    pointerEvents: 'box-none',
  },
  add: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.pill,
    borderWidth: 3,
    borderColor: Colors.cream,
    backgroundColor: Colors.forest,
    boxShadow: '0 4px 12px rgba(36, 40, 34, 0.25)',
  },
  addPressed: { transform: [{ scale: 0.95 }] },
});
