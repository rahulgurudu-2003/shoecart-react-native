import { colors } from './colors';
import { spacing, normalize } from './spacing';
import { typography, presets } from './typography';
import { MD3LightTheme, configureFonts } from 'react-native-paper';
import { DefaultTheme as NavigationDefaultTheme } from '@react-navigation/native';

export { colors, spacing, typography, presets, normalize };

export const theme = {
  colors,
  spacing,
  typography,
  presets,
};

export const paperTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    secondary: colors.secondary,
    background: colors.background,
    surface: colors.surface,
    error: colors.error,
    outline: colors.border,
  },
};

export const navigationTheme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.card,
    text: colors.textPrimary,
    border: colors.border,
    notification: colors.secondary,
  },
};

export type AppTheme = typeof theme;
export default theme;
