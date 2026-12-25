import { Tabs } from 'expo-router';
import { useWindowDimensions } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, WideBreakpoint } from '@/constants/theme';
import { useSafeArea } from '@/hooks/use-safe-area';

const tabs = [
  { name: 'closet', title: 'Closet' },
  { name: 'match', title: 'Match' },
  { name: 'build', title: 'Build' },
  { name: 'saved', title: 'Saved' },
] as const;

export default function TabsLayout() {
  const { width, fontScale } = useWindowDimensions();
  const isWide = width >= WideBreakpoint;
  const safe = useSafeArea();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: Colors.cream },
        tabBarPosition: isWide ? 'left' : 'bottom',
        tabBarActiveTintColor: Colors.forest,
        tabBarInactiveTintColor: Colors.muted,
        tabBarActiveBackgroundColor: isWide ? Colors.pistachio : undefined,
        tabBarLabelStyle: { fontFamily: Fonts.semibold, fontSize: isWide ? 15 : 12, ...(isWide && { lineHeight: 34 }) },
        tabBarItemStyle: { minHeight: 48 },
        tabBarStyle: [
          { backgroundColor: Colors.paper, borderColor: Colors.line },
          isWide
            ? {
                minWidth: 200,
                width: safe('left', 200),
                paddingTop: safe('top', 15),
                paddingBottom: safe('bottom', 15),
                paddingStart: safe('left', 15),
              }
            : {
                height: safe('bottom', 46 + 16 * fontScale),
                paddingTop: 4,
                paddingBottom: safe('bottom'),
                paddingLeft: safe('left'),
                paddingRight: safe('right'),
              },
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
