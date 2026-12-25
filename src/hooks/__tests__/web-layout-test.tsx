import { render, screen } from '@testing-library/react-native';
import { Dimensions, Platform, StyleSheet, Text } from 'react-native';

import TabsLayout from '@/app/(tabs)/_layout';
import { Screen } from '@/components/ui/screen';
import { OutfitPreview } from '@/features/build/outfit-preview';

let mockScreenOptions: { tabBarStyle: object };
jest.mock('expo-router', () => {
  const Tabs = (props: { screenOptions: typeof mockScreenOptions }) => {
    mockScreenOptions = props.screenOptions;
    return null;
  };
  return { Tabs: Object.assign(Tabs, { Screen: () => null }) };
});

const originalDocument = globalThis.document;

/** The web version on an iPhone 844 points tall, with this much of it left above the keyboard. */
function openOnWeb(visibleHeight = 844, width = 390) {
  jest.replaceProperty(Platform, 'OS', 'web' as typeof Platform.OS);
  jest.spyOn(Dimensions, 'get').mockReturnValue({ width, height: visibleHeight, scale: 3, fontScale: 1 });
  Object.assign(globalThis, { document: { documentElement: { clientHeight: 844 } } });
}

afterEach(() => {
  jest.restoreAllMocks();
  Object.assign(globalThis, { document: originalDocument });
});

it('keeps pages clear of the clock and notch', async () => {
  openOnWeb();
  await render(<Screen testID="page"><Text>Hello</Text></Screen>);
  const styles = StyleSheet.flatten(screen.getByTestId('page').parent?.props.style);
  expect(styles.paddingTop).toContain('env(safe-area-inset-top');
  expect(styles.paddingLeft).toContain('env(safe-area-inset-left');
  expect(styles.paddingRight).toContain('env(safe-area-inset-right');
});

it('keeps the tabs above the home indicator', async () => {
  openOnWeb();
  await render(<TabsLayout />);
  const styles = StyleSheet.flatten(mockScreenOptions.tabBarStyle) as Record<string, unknown>;
  expect(styles.height).toBe('calc(62px + env(safe-area-inset-bottom, 0px))');
  expect(styles.paddingBottom).toContain('env(safe-area-inset-bottom');
});

it('keeps the outfit preview the same size while the keyboard is open', async () => {
  const previewWidth = async (visibleHeight: number) => {
    openOnWeb(visibleHeight);
    const { toJSON, unmount } = await render(<OutfitPreview items={[]} title="Today" />);
    const root = toJSON() as unknown as { props: { style: object } };
    const { maxWidth } = StyleSheet.flatten(root.props.style) as { maxWidth: number };
    await unmount();
    jest.restoreAllMocks();
    return maxWidth;
  };
  expect(await previewWidth(500)).toBe(await previewWidth(844));
});
