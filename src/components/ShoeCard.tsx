import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Text, IconButton } from 'react-native-paper';
import { Feather } from '@expo/vector-icons';
import { Shoe } from '../utils/types';
import { colors, useTheme } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { presets } from '../theme/typography';
import { formatCurrency } from '../utils/formatters';
import { getShoeImageSource } from '../utils/constants';

interface ShoeCardProps {
  shoe: Shoe;
  onPress: () => void;
  variant?: 'grid' | 'list';
  onEditPress?: () => void; // If provided, shows edit icon (Admin mode)
}

export const ShoeCard: React.FC<ShoeCardProps> = React.memo(({
  shoe,
  onPress,
  variant = 'grid',
  onEditPress,
}) => {
  const { colors, isDarkMode } = useTheme();
  const isOutOfStock = shoe.stock === 0;

  const isRemoteOrCustom = shoe.imageUri && (
    shoe.imageUri.startsWith('http') ||
    shoe.imageUri.startsWith('file://') ||
    shoe.imageUri.startsWith('content://') ||
    shoe.imageUri.startsWith('data:')
  );
  const contentFitMode = isRemoteOrCustom ? 'cover' : 'contain';

  if (variant === 'list') {
    // Horizontal layout (Admin List style)
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        style={[styles.listContainer, { backgroundColor: colors.surface, borderColor: colors.border }, isOutOfStock && styles.outOfStockOpacity]}
      >
        <Image
          source={getShoeImageSource(shoe.imageUri)}
          style={styles.listImage}
          contentFit={contentFitMode}
          transition={200}
        />
        <View style={styles.listInfo}>
          <Text style={[styles.modelText, { color: colors.textPrimary }]}>{shoe.brand} {shoe.model}</Text>
          <Text style={[styles.priceText, { color: colors.primary }]}>{formatCurrency(shoe.price)}</Text>
          <Text style={[styles.stockLabel, { color: colors.textSecondary }]}>Stock: {shoe.stock}</Text>
        </View>
        {onEditPress ? (
          <TouchableOpacity
            style={[styles.editBtnWrapper, { backgroundColor: isDarkMode ? '#334155' : '#F1F5F9' }]}
            onPress={onEditPress}
            activeOpacity={0.7}
          >
            <Feather name="edit-2" size={16} color={colors.textSecondary} />
          </TouchableOpacity>
        ) : null}
      </TouchableOpacity>
    );
  }

  // Vertical Grid layout (User Catalog style)
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.gridContainer, { backgroundColor: colors.surface, borderColor: colors.border }, isOutOfStock && styles.outOfStockOpacity]}
    >
      <View style={[styles.imageWrapper, { backgroundColor: isDarkMode ? '#334155' : '#F8FAFC' }]}>
        <Image
          source={getShoeImageSource(shoe.imageUri)}
          style={isRemoteOrCustom ? { width: '100%', height: '100%' } : styles.gridImage}
          contentFit={contentFitMode}
          transition={200}
        />
        {isOutOfStock ? (
          <View style={styles.outOfStockBadge}>
            <Text style={styles.outOfStockBadgeText}>SOLD OUT</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.gridInfo}>
        <Text style={[styles.brandText, { color: colors.textSecondary }]}>{shoe.brand}</Text>
        <Text style={[styles.gridModelText, { color: colors.textPrimary }]} numberOfLines={1}>
          {shoe.model}
        </Text>
        <View style={styles.gridFooter}>
          <Text style={[styles.gridPriceText, { color: colors.textPrimary }]}>{formatCurrency(shoe.price)}</Text>
          {!isOutOfStock && shoe.stock <= 5 && (
            <Text style={[styles.lowStockBadge, { color: colors.warning, backgroundColor: colors.warningLight }]}>Only {shoe.stock} left</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  listContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: spacing.md + 4,
    marginBottom: spacing.md + 2,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  listImage: {
    width: 130,
    height: 95,
    borderRadius: 12,
  },
  listInfo: {
    flex: 1,
    marginLeft: spacing.lg,
    justifyContent: 'center',
  },
  brandText: {
    ...presets.caption,
    color: colors.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  modelText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginVertical: 4,
  },
  priceText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  stockText: {
    ...presets.caption,
    marginTop: 4,
  },
  inStockText: {
    color: colors.textSecondary,
  },
  outOfStockText: {
    color: colors.error,
    fontWeight: '600',
  },
  editBtnWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stockLabel: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
  },
  gridContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: spacing.md,
    margin: spacing.xs,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  imageWrapper: {
    width: '100%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  gridImage: {
    width: '85%',
    height: '85%',
  },
  gridInfo: {
    marginTop: spacing.sm,
  },
  gridModelText: {
    ...presets.body2,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginVertical: 2,
  },
  gridFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  gridPriceText: {
    ...presets.body2,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  outOfStockOpacity: {
    opacity: 0.65,
  },
  outOfStockBadge: {
    position: 'absolute',
    backgroundColor: 'rgba(239, 68, 68, 0.95)',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  outOfStockBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  lowStockBadge: {
    fontSize: 9,
    color: colors.warning,
    fontWeight: 'bold',
    backgroundColor: colors.warningLight,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
});

export default ShoeCard;
