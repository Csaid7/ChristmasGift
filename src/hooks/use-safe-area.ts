import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Edge = 'top' | 'right' | 'bottom' | 'left';

/**
 * Adds the space taken by the notch, clock or home indicator to a size: `safe('bottom', 16)`.
 *
 * On web, Expo Router reports these insets as zero (since SDK 58), so the browser adds them in CSS.
 * React Native's types only know numbers, but web styles accept the CSS text.
 */
export function useSafeArea() {
  const insets = useSafeAreaInsets();
  return (edge: Edge, size = 0): number =>
    Platform.OS === 'web'
      ? (`calc(${size}px + env(safe-area-inset-${edge}, 0px))` as unknown as number)
      : size + insets[edge];
}
