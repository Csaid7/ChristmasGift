import { renderHook } from '@testing-library/react-native';
import { Dimensions, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppHeight } from '../use-app-height';
import { useSafeArea } from '../use-safe-area';

afterEach(() => jest.restoreAllMocks());

describe('useSafeArea', () => {
  it('adds the measured inset on native', async () => {
    jest.mocked(useSafeAreaInsets).mockReturnValueOnce({ top: 47, right: 0, bottom: 34, left: 0 });
    const { result } = await renderHook(() => useSafeArea());
    expect(result.current('bottom', 62)).toBe(96);
  });

  it('lets the browser add it on web, where the router reports zero', async () => {
    jest.replaceProperty(Platform, 'OS', 'web' as typeof Platform.OS);
    const { result } = await renderHook(() => useSafeArea());
    expect(result.current('bottom', 62)).toBe('calc(62px + env(safe-area-inset-bottom, 0px))');
  });
});

describe('useAppHeight', () => {
  it('ignores the iPhone keyboard on web', async () => {
    const original = Object.getOwnPropertyDescriptor(globalThis, 'document');
    Object.defineProperty(globalThis, 'document', {
      configurable: true,
      value: { documentElement: { clientHeight: 844 } },
    });
    jest.replaceProperty(Platform, 'OS', 'web' as typeof Platform.OS);
    // What React Native Web reports while the keyboard is open.
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 500, scale: 3, fontScale: 1 });
    const { result } = await renderHook(() => useAppHeight());
    expect(result.current).toBe(844);
    if (original) {
      Object.defineProperty(globalThis, 'document', original);
    } else {
      Reflect.deleteProperty(globalThis, 'document');
    }
  });
});
