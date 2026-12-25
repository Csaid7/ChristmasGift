import { Image } from 'expo-image';
import { type ColorValue, View } from 'react-native';

import { Colors } from '@/constants/theme';

const icons = {
  accessory: require('@/assets/images/icons/accessory.svg'),
  all: require('@/assets/images/icons/all.svg'),
  arrow: require('@/assets/images/icons/arrow.svg'),
  bottom: require('@/assets/images/icons/bottom.svg'),
  build: require('@/assets/images/icons/build.svg'),
  check: require('@/assets/images/icons/check.svg'),
  chevron: require('@/assets/images/icons/chevron.svg'),
  closet: require('@/assets/images/icons/closet.svg'),
  dress: require('@/assets/images/icons/dress.svg'),
  match: require('@/assets/images/icons/match.svg'),
  outerwear: require('@/assets/images/icons/outerwear.svg'),
  plus: require('@/assets/images/icons/plus.svg'),
  saved: require('@/assets/images/icons/saved.svg'),
  shoes: require('@/assets/images/icons/shoes.svg'),
  top: require('@/assets/images/icons/top.svg'),
};

export type IconName = keyof typeof icons;

type IconProps = { name: IconName; size?: number; color?: ColorValue; flipped?: boolean };

/** Always decorative: the control around it must carry the label. */
export function Icon({ name, size = 24, color = Colors.forest, flipped = false }: IconProps) {
  return (
    <View aria-hidden style={flipped && { transform: [{ rotate: '180deg' }] }}>
      <Image source={icons[name]} tintColor={color as string} style={{ width: size, height: size }} />
    </View>
  );
}
