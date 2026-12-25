import '@/global.css';

import { useFonts } from 'expo-font';
import { Stack, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { Colors, FontFiles } from '@/constants/theme';
import { OutfitsProvider } from '@/features/outfits/outfits-context';
import { UpdateNotice } from '@/features/update/update-notice';
import { useBrowserColor } from '@/hooks/use-browser-color';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts(FontFiles);
  // If a font fails to load, show the app with system fonts rather than nothing.
  const ready = loaded || error !== null;

  // The welcome screen starts with a dark green panel; every other screen starts with cream.
  useBrowserColor(usePathname() === '/' ? Colors.forest : Colors.cream);

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) {
    return null;
  }

  return (
    <OutfitsProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.cream } }}>
        <Stack.Screen name="index" options={{ title: 'Laylah’s Closet' }} />
        <Stack.Screen name="(tabs)" />
      </Stack>
      {process.env.EXPO_OS === 'web' && <UpdateNotice />}
    </OutfitsProvider>
  );
}
