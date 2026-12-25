import type { ReactNode } from 'react';
import {
  Platform,
  ScrollView,
  type ScrollViewProps,
  StyleSheet,
  useWindowDimensions,
  View,
  type ViewStyle,
} from 'react-native';

import { Colors, MaxContentWidth, Spacing, WideBreakpoint } from '@/constants/theme';
import { useSafeArea } from '@/hooks/use-safe-area';

type ScreenProps = ScrollViewProps & {
  /** Stays in place while the page scrolls. */
  overlay?: ReactNode;
};

/** The page inside every tab. Only its content scrolls, so the navigation never moves. */
export function Screen({ overlay, contentContainerStyle, children, ...props }: ScreenProps) {
  // On wide windows the side navigation already keeps clear of the left edge.
  const isWide = useWindowDimensions().width >= WideBreakpoint;
  const safe = useSafeArea();
  const insets = {
    paddingTop: safe('top'),
    paddingRight: safe('right'),
    paddingLeft: isWide ? 0 : safe('left'),
  };
  return (
    <View style={[styles.screen, insets]}>
      <ScrollView
        style={steadyPage}
        contentContainerStyle={[styles.content, contentContainerStyle]}
        {...props}>
        {children}
      </ScrollView>
      {overlay}
    </View>
  );
}

const steadyPage = Platform.select({
  web: {
    // Keeps the scrollbar's space on short pages too, so content does not shift sideways between tabs.
    scrollbarGutter: 'stable',
    // Pulling past the end stays inside the page. Only here: on the sideways rows it would block vertical swipes.
    overscrollBehavior: 'contain',
  } as ViewStyle,
});

/** Keeps a short column in view beside a long one. React Native's types leave out this web value. */
export const stickyColumn = Platform.select({
  web: { position: 'sticky' as 'relative', top: Spacing.md },
});

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  content: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', paddingBottom: Spacing.xl },
});
