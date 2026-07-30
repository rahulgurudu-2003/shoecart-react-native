import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, IconButton } from 'react-native-paper';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { presets } from '../theme/typography';
import Button from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon = 'database-off',
  actionText,
  onAction,
}) => {
  return (
    <View style={styles.container}>
      <IconButton
        icon={icon}
        size={64}
        iconColor={colors.textMuted}
        style={styles.icon}
      />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {actionText && onAction ? (
        <Button
          title={actionText}
          onPress={onAction}
          variant="outline"
          style={styles.button}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxl,
    marginVertical: spacing.xl,
  },
  icon: {
    margin: 0,
    opacity: 0.7,
  },
  title: {
    ...presets.h3,
    color: colors.textPrimary,
    fontWeight: '700',
    marginTop: spacing.md,
    textAlign: 'center',
  },
  description: {
    ...presets.body2,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
    lineHeight: 20,
  },
  button: {
    minWidth: 160,
  },
});

export default EmptyState;
