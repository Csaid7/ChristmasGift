import { StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';

import { AppText } from './app-text';
import { Tag } from './tag';

type ScreenHeaderProps = { title: string; accent: string };

/** Every tab uses this header, so demo mode is always labeled. */
export function ScreenHeader({ title, accent }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.row}>
        <AppText variant="title">{title}</AppText>
        <View>
          <Tag label="Demo" />
        </View>
      </View>
      <AppText variant="hand">{accent}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: Spacing.md, paddingTop: Spacing.md, paddingBottom: Spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
