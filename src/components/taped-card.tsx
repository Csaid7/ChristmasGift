import type { ReactNode } from 'react';
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';

import { Colors } from '@/constants/theme';

/** A scrapbook photo held down with a strip of tape. */
export function TapedCard({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.tape} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 10,
    backgroundColor: Colors.paper,
    borderRadius: 4,
    boxShadow: '0 3px 10px rgba(36, 40, 34, 0.14)',
  },
  tape: {
    position: 'absolute',
    zIndex: 1,
    top: -11,
    left: '50%',
    width: 74,
    height: 22,
    marginLeft: -37,
    backgroundColor: Colors.pink,
    opacity: 0.9,
    transform: [{ rotate: '-3deg' }],
  },
});
