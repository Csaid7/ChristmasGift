import { Pressable, StyleSheet } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';

import { AppText } from './app-text';
import { Icon, type IconName } from './icon';

type ButtonProps = { label: string; onPress: () => void; icon?: IconName };

export function Button({ label, onPress, icon }: ButtonProps) {
  return (
    <Pressable
      role="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <AppText variant="label" style={styles.label}>
        {label}
      </AppText>
      {icon && <Icon name={icon} size={20} color={Colors.pink} />}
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
  pressed: { opacity: 0.85 },
  label: { color: Colors.cream, fontSize: 17, lineHeight: 22 },
});
