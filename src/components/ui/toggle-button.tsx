import { Platform, Pressable, type PressableProps } from 'react-native';

type ToggleButtonProps = Omit<PressableProps, 'role'> & { selected: boolean };

/**
 * A button that stays on or off. It is a real button on the web, so both Enter and Space work.
 * The web announces this state as "pressed"; iOS and Android announce it as "selected".
 */
export function ToggleButton({ selected, ...rest }: ToggleButtonProps) {
  const state = Platform.select({
    web: { 'aria-pressed': selected },
    default: { 'aria-selected': selected },
  });
  return <Pressable role="button" {...state} {...rest} />;
}
