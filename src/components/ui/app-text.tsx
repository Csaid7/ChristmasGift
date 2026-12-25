import { StyleSheet, Text, type TextProps } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

type AppTextProps = TextProps & {
  variant?: keyof typeof variants;
};

/** All text in the app. Titles are announced as headings by screen readers. */
export function AppText({ variant = 'body', style, ...rest }: AppTextProps) {
  return (
    <Text role={variant === 'title' ? 'heading' : undefined} style={[variants[variant], style]} {...rest} />
  );
}

const variants = StyleSheet.create({
  title: { fontFamily: Fonts.display, fontSize: 38, lineHeight: 42, color: Colors.charcoal },
  subtitle: { fontFamily: Fonts.display, fontSize: 24, lineHeight: 30, color: Colors.charcoal },
  hand: { fontFamily: Fonts.hand, fontSize: 21, lineHeight: 30, color: Colors.forest },
  body: { fontFamily: Fonts.body, fontSize: 16, lineHeight: 24, color: Colors.charcoal },
  label: { fontFamily: Fonts.semibold, fontSize: 15, lineHeight: 20, color: Colors.charcoal },
  caption: { fontFamily: Fonts.medium, fontSize: 13, lineHeight: 17, color: Colors.muted },
});
