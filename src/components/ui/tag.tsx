import { StyleSheet, View } from 'react-native';

import { Colors, Fonts, Radius } from '@/constants/theme';

import { AppText } from './app-text';

/** A small word label, such as "Demo" or "Coming soon". */
export function Tag({ label }: { label: string }) {
  return (
    <View style={styles.tag}>
      <AppText style={styles.text}>{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.pink,
    borderRadius: Radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  text: { fontFamily: Fonts.semibold, fontSize: 13, lineHeight: 17 },
});
