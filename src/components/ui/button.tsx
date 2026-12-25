import { Pressable, StyleSheet } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';

import { AppText } from './app-text';
import { Icon, type IconName } from './icon';

type ButtonProps = {
  label: string;
  onPress: () => void;
  icon?: IconName;
  variant?: 'primary' | 'secondary';
};

export function Button({ label, onPress, icon, variant = 'primary' }: ButtonProps) {
  const secondary = variant === 'secondary';
  return (
    <Pressable
      role="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, secondary && styles.secondary, pressed && styles.pressed]}>
      <AppText variant="label" style={[styles.label, secondary && styles.secondaryLabel]}>
        {label}
      </AppText>
      {icon && <Icon name={icon} size={20} color={secondary ? Colors.forest : Colors.pink} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 54,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    backgroundColor: Colors.forest,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  secondary: { borderWidth: 1.5, borderColor: Colors.forest, backgroundColor: 'transparent' },
  pressed: { opacity: 0.85 },
  label: { color: Colors.cream, fontSize: 17, lineHeight: 22 },
  secondaryLabel: { color: Colors.forest },
});
