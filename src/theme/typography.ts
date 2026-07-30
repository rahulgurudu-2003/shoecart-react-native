import { TextStyle } from 'react-native';
import { normalize } from './spacing';

export const typography = {
  sizes: {
    xs: normalize(10),
    sm: normalize(12),
    base: normalize(14),
    md: normalize(16),
    lg: normalize(18),
    xl: normalize(20),
    xxl: normalize(24),
    xxxl: normalize(32),
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
  },
  lineHeights: {
    xs: normalize(14),
    sm: normalize(16),
    base: normalize(20),
    md: normalize(24),
    lg: normalize(26),
    xl: normalize(28),
    xxl: normalize(32),
    xxxl: normalize(40),
  },
};

export const presets = {
  h1: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    lineHeight: typography.lineHeights.xxl,
  } as TextStyle,
  h2: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semiBold,
    lineHeight: typography.lineHeights.xl,
  } as TextStyle,
  h3: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold,
    lineHeight: typography.lineHeights.lg,
  } as TextStyle,
  body1: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.regular,
    lineHeight: typography.lineHeights.md,
  } as TextStyle,
  body2: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.regular,
    lineHeight: typography.lineHeights.base,
  } as TextStyle,
  button: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold,
    lineHeight: typography.lineHeights.md,
  } as TextStyle,
  caption: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    lineHeight: typography.lineHeights.sm,
  } as TextStyle,
};
export type TypographyPreset = keyof typeof presets;
