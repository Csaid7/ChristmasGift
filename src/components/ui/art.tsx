import { Image, type ImageProps } from 'expo-image';
import { type StyleProp, View, type ViewStyle } from 'react-native';

type ArtProps = { source: ImageProps['source']; style?: StyleProp<ViewStyle> };

/** A decorative illustration, hidden from screen readers and ignored by touch. */
export function Art({ source, style }: ArtProps) {
  return (
    <View aria-hidden style={[{ pointerEvents: 'none' }, style]}>
      <Image source={source} contentFit="contain" style={{ width: '100%', height: '100%' }} />
    </View>
  );
}
