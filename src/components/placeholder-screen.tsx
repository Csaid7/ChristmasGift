import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Tag } from '@/components/ui/tag';
import { Colors, Spacing } from '@/constants/theme';

type PlaceholderScreenProps = {
  title: string;
  accent: string;
  message: string;
  /** Shows what the feature will look like. */
  children: ReactNode;
};

/** A tab whose feature is not built yet. It says so plainly. */
export function PlaceholderScreen({ title, accent, message, children }: PlaceholderScreenProps) {
  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title={title} accent={accent} />
        <View style={styles.preview}>{children}</View>
        <View style={styles.copy}>
          <Tag label="Coming soon" />
          <AppText>{message}</AppText>
          <Button label="Browse the closet" icon="arrow" onPress={() => router.navigate('/closet')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingBottom: Spacing.xl },
  preview: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.md },
  copy: { paddingHorizontal: Spacing.md, gap: Spacing.md },
});
