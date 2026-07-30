import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const scale = SCREEN_WIDTH / 375;

export const normalize = (size: number) => {
  const boundedScale = Math.max(0.85, Math.min(scale, 1.25));
  return Math.round(PixelRatio.roundToNearestPixel(size * boundedScale));
};

export const spacing = {
  none: 0,
  xxs: normalize(2),
  xs: normalize(4),
  sm: normalize(8),
  md: normalize(12),
  lg: normalize(16),
  xl: normalize(24),
  xxl: normalize(32),
  xxxl: normalize(48),
  layout: normalize(16),
};

export type Spacing = keyof typeof spacing;
