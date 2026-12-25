import { useSyncExternalStore } from 'react';
import { Dimensions, Platform } from 'react-native';

/**
 * The app's height, for sizing things on the page.
 * On an iPhone, the web version of `useWindowDimensions` gets shorter when the keyboard opens,
 * so anything sized with it would jump while she types. The page itself keeps its height.
 */
export const useAppHeight = () => useSyncExternalStore(subscribe, getHeight);

const subscribe = (onChange: () => void) => {
  const subscription = Dimensions.addEventListener('change', onChange);
  return () => subscription.remove();
};

const getHeight = () =>
  Platform.OS === 'web' ? document.documentElement.clientHeight : Dimensions.get('window').height;
