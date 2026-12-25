import { useEffect } from 'react';

/** Web only: colors the strip behind the iPhone clock, and the browser's own bars, to match the screen. */
export function useBrowserColor(color: string) {
  useEffect(() => {
    if (process.env.EXPO_OS === 'web') {
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
    }
  }, [color]);
}
