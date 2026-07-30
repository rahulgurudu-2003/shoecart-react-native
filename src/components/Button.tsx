import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Text } from 'react-native-paper';
import { colors, useTheme } from '../theme/colors';
import { spacing, normalize } from '../theme/spacing';
import { presets } from '../theme/typography';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  disabled?: boolean;
  loading?: boolean;
  style?: any;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}) => {
  const { colors: dynamicColors } = useTheme();

  const getContainerStyle = () => {
    switch (variant) {
      case 'secondary':
        return [styles.secondaryContainer, { backgroundColor: dynamicColors.secondary, shadowColor: dynamicColors.secondary }];
      case 'danger':
        return [styles.dangerContainer, { backgroundColor: dynamicColors.error, shadowColor: dynamicColors.error }];
      case 'outline':
        return [styles.outlineContainer, { borderColor: dynamicColors.border }];
      case 'primary':
      default:
        return [styles.primaryContainer, { backgroundColor: dynamicColors.primary, shadowColor: dynamicColors.primary }];
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case 'outline':
        return [styles.outlineText, { color: dynamicColors.primary }];
      case 'secondary':
      case 'danger':
      case 'primary':
      default:
        return [styles.primaryText, { color: '#FFFFFF' }];
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.baseContainer,
        getContainerStyle(),
        disabled && [styles.disabledContainer, { backgroundColor: dynamicColors.border }],
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'outline' ? dynamicColors.primary : '#FFFFFF'}
          size="small"
        />
      ) : (
        <Text style={[getTextStyle(), disabled && [styles.disabledText, { color: dynamicColors.textMuted }]]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseContainer: {
    height: normalize(48),
    borderRadius: normalize(8),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
  },
  primaryContainer: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  secondaryContainer: {
    backgroundColor: colors.secondary,
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  dangerContainer: {
    backgroundColor: colors.error,
    shadowColor: colors.error,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  outlineContainer: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
  disabledContainer: {
    backgroundColor: colors.border,
    shadowOpacity: 0,
    elevation: 0,
  },
  primaryText: {
    ...presets.button,
    color: '#FFFFFF',
  },
  outlineText: {
    ...presets.button,
    color: colors.textPrimary,
  },
  disabledText: {
    color: colors.textMuted,
  },
});

export default Button;
