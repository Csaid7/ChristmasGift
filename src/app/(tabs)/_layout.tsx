import { Tabs } from 'expo-router';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, WideBreakpoint } from '@/constants/theme';

const tabs = [
  { name: 'closet', title: 'Closet' },
  { name: 'match', title: 'Match' },
  { name: 'build', title: 'Build' },
  { name: 'saved', title: 'Saved' },
] as const;

export default function TabsLayout() {
  const { width, fontScale } = useWindowDimensions();
  const isWide = width >= WideBreakpoint;
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: Colors.cream },
        tabBarPosition: isWide ? 'left' : 'bottom',
        tabBarActiveTintColor: Colors.forest,
        tabBarInactiveTintColor: Colors.muted,
        tabBarActiveBackgroundColor: isWide ? Colors.pistachio : undefined,
        tabBarLabelStyle: { fontFamily: Fonts.semibold, fontSize: isWide ? 15 : 12 },
        tabBarItemStyle: { minHeight: 48 },
        tabBarStyle: [
          { backgroundColor: Colors.paper, borderColor: Colors.line },
          isWide ? { minWidth: 200, width: 200 } : { height: 46 + 16 * fontScale + insets.bottom, paddingTop: 4 },
        ],
      }}>
      {tabs.map(({ name, title }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color, size }) => <Icon name={name} color={color} size={size} />,
          }}
        />
      ))}
    </Tabs>
  );
}
