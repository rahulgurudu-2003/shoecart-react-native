import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert, Animated, PanResponder, StatusBar, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Text, IconButton } from 'react-native-paper';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { addToCart } from '../../redux/slices/CartSlice';
import { colors, useTheme } from '../../theme/colors';
import { spacing, normalize } from '../../theme/spacing';
import { presets } from '../../theme/typography';
import { formatCurrency } from '../../utils/formatters';
import { getShoeImageSource } from '../../utils/constants';
import Button from '../../components/Button';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserStackParamList } from '../../navigators/Types';
import { Feather } from '@expo/vector-icons';

type Props = NativeStackScreenProps<UserStackParamList, 'ShoeDetails'>;

export const ShoeDetails: React.FC<Props> = ({ route, navigation }) => {
  const dispatch = useAppDispatch();
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const { shoeId } = route.params;

  const shoe = useAppSelector(state =>
    state.shoes.items.find(item => item.id === shoeId)
  );

  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [showToast, setShowToast] = useState(false);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [isZoomed, setIsZoomed] = useState(false);
  const scale = useRef(new Animated.Value(1)).current;
  const lastScale = useRef(1);
  const gestureStartScale = useRef(1);
  const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const lastPan = useRef({ x: 0, y: 0 });
  const initialDistance = useRef<number | null>(null);

  useEffect(() => {
    const scaleId = scale.addListener(({ value }) => {
      lastScale.current = value;
      if (value > 1.05 && !isZoomed) {
        setIsZoomed(true);
      } else if (value <= 1.05 && isZoomed) {
        setIsZoomed(false);
      }
    });
    const panId = pan.addListener(({ x, y }) => {
      lastPan.current = { x, y };
    });
    return () => {
      scale.removeListener(scaleId);
      pan.removeListener(panId);
    };
  }, [isZoomed]);

  const getDistance = (touches: any[]) => {
    if (touches.length < 2) return 0;
    const dx = touches[0].pageX - touches[1].pageX;
    const dy = touches[0].pageY - touches[1].pageY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt, gestureState) => {
        const touches = evt.nativeEvent.touches;
        gestureStartScale.current = lastScale.current;
        if (touches.length >= 2) {
          initialDistance.current = getDistance(touches);
        }
        pan.setOffset({ x: lastPan.current.x, y: lastPan.current.y });
        pan.setValue({ x: 0, y: 0 });
      },
      onPanResponderMove: (evt, gestureState) => {
        const touches = evt.nativeEvent.touches;
        if (touches.length >= 2) {
          if (initialDistance.current) {
            const currentDist = getDistance(touches);
            const ratio = currentDist / initialDistance.current;
            const dampedRatio = 1 + (ratio - 1) * 0.45;
            const newScale = gestureStartScale.current * dampedRatio;
            const boundedScale = Math.max(1, Math.min(newScale, 4));
            scale.setValue(boundedScale);
          }
        } else if (touches.length === 1 && lastScale.current > 1.05) {
          pan.setValue({ x: gestureState.dx * 0.4, y: gestureState.dy * 0.4 });
        }
      },
      onPanResponderRelease: () => {
        pan.flattenOffset();
        if (lastScale.current < 1.1) {
          Animated.parallel([
            Animated.spring(scale, {
              toValue: 1,
              friction: 12,
              tension: 30,
              useNativeDriver: true,
            }),
            Animated.spring(pan, {
              toValue: { x: 0, y: 0 },
              friction: 12,
              tension: 30,
              useNativeDriver: true,
            }),
          ]).start(() => {
            setIsZoomed(false);
          });
        }
        initialDistance.current = null;
      },
    })
  ).current;

  const lastTap = useRef<number>(0);
  const handleDoubleTap = () => {
    const now = Date.now();
    if (now - lastTap.current < 300) {
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          friction: 12,
          tension: 30,
          useNativeDriver: true,
        }),
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          friction: 12,
          tension: 30,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIsZoomed(false);
      });
    } else {
      lastTap.current = now;
    }
  };

  if (!shoe) {
    return (
      <View style={styles.errorContainer}>
        <IconButton icon="alert-circle-outline" size={48} iconColor={colors.error} />
        <Text style={styles.errorText}>Shoe details not found.</Text>
        <Button title="Go Back" onPress={() => navigation.goBack()} variant="outline" />
      </View>
    );
  }

  const isOutOfStock = shoe.stock === 0;

  const handleAddToCart = (showSuccessAlert = true) => {
    if (isOutOfStock) {
      Alert.alert('Out of stock', 'This shoe is currently out of stock.');
      return false;
    }

    if (selectedSize === null) {
      Alert.alert('Select Size', 'Please choose a shoe size before adding to cart.');
      return false;
    }

    dispatch(
      addToCart({
        shoe,
        selectedSize,
        quantity: 1,
      })
    );

    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setShowToast(true);
    toastTimeoutRef.current = setTimeout(() => {
      setShowToast(false);
      toastTimeoutRef.current = null;
    }, 2500);

    return true;
  };

  const handleBuyNow = () => {
    const success = handleAddToCart(false);
    if (success) {
      navigation.navigate('UserTabs', { screen: 'CartTab' });
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={colors.surface} />
      {showToast && (
        <View style={[styles.toastContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <IconButton icon="check-circle" iconColor="#10B981" size={20} style={styles.toastIcon} />
          <Text style={[styles.toastText, { color: colors.textPrimary }]}>Added to cart</Text>
          <IconButton
            icon="close"
            iconColor={colors.textSecondary}
            size={16}
            onPress={() => setShowToast(false)}
            style={styles.toastClose}
          />
        </View>
      )}


      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight, paddingTop: insets.top + 12 }]}>
        <IconButton
          icon="arrow-left"
          size={24}
          iconColor={colors.textPrimary}
          onPress={() => navigation.goBack()}
          style={[styles.backBtn, { backgroundColor: isDarkMode ? '#334155' : '#F1F5F9' }]}
        />
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Shoe Details</Text>
        <IconButton
          icon="shopping-outline"
          size={24}
          iconColor={colors.textPrimary}
          onPress={() => navigation.navigate('UserTabs', { screen: 'CartTab' })}
          style={[styles.backBtn, { backgroundColor: isDarkMode ? '#334155' : '#F1F5F9' }]}
        />
      </View>

      <ScrollView scrollEnabled={!isZoomed} contentContainerStyle={styles.scrollContent}>

        {(() => {
          const isRemoteOrCustom = shoe.imageUri && (
            shoe.imageUri.startsWith('http') ||
            shoe.imageUri.startsWith('file://') ||
            shoe.imageUri.startsWith('content://') ||
            shoe.imageUri.startsWith('data:')
          );
          const contentFitMode = isRemoteOrCustom ? 'cover' : 'contain';

          return (
            <View
              {...panResponder.panHandlers}
              style={[styles.imageCard, { overflow: 'hidden' }]}
            >
              <TouchableOpacity
                activeOpacity={1}
                onPress={handleDoubleTap}
                style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}
              >
                <Animated.View
                  style={[
                    styles.shoeImage,
                    isRemoteOrCustom && { borderRadius: 16 },
                    {
                      transform: [
                        { scale: scale },
                        { translateX: pan.x },
                        { translateY: pan.y },
                      ],
                    },
                  ]}
                >
                  <Image
                    source={getShoeImageSource(shoe.imageUri)}
                    style={{ width: '100%', height: '100%' }}
                    contentFit={contentFitMode}
                    transition={200}
                  />
                </Animated.View>
              </TouchableOpacity>
            </View>
          );
        })()}


        <View style={styles.infoSection}>

          <Text style={[styles.shoeFullName, { color: colors.textPrimary }]}>{shoe.brand} {shoe.model}</Text>


          <View style={styles.priceRatingRow}>
            <Text style={[styles.amountText, { color: colors.textPrimary }]}>{formatCurrency(shoe.price)}</Text>
            <View style={styles.ratingRow}>
              <IconButton icon="star" iconColor="#F59E0B" size={16} style={styles.starIcon} />
              <Text style={[styles.ratingText, { color: colors.textPrimary }]}>4.5 <Text style={[styles.reviewText, { color: colors.textSecondary }]}>(120 reviews)</Text></Text>
            </View>
          </View>


          <Text
            style={[
              styles.stockStatus,
              isOutOfStock ? styles.outOfStock : shoe.stock <= 5 ? styles.lowStock : styles.inStock,
            ]}
          >
            {isOutOfStock
              ? 'Out of Stock'
              : shoe.stock <= 5
                ? `Only ${shoe.stock} items left in stock!`
                : 'In Stock'}
          </Text>


          <View style={styles.sizesSection}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Available Sizes</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.sizesScrollContent}
            >
              {shoe.sizes.map(size => {
                const isSelected = selectedSize === size;
                return (
                  <TouchableOpacity
                    key={size}
                    activeOpacity={0.8}
                    onPress={() => setSelectedSize(size)}
                    style={[
                      styles.sizeCircle,
                      { backgroundColor: colors.surface, borderColor: colors.border },
                      isSelected && { backgroundColor: colors.primary, borderColor: colors.primary },
                    ]}
                  >
                    <Text
                      style={[
                        styles.sizeText,
                        { color: colors.textPrimary },
                        isSelected && styles.sizeTextActive,
                      ]}
                    >
                      {size}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>


          <View style={styles.descriptionSection}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Description</Text>
            <Text style={[styles.descriptionText, { color: colors.textSecondary }]}>
              {shoe.description || `The ${shoe.brand} ${shoe.model} delivers all-day comfort and athletic styling with its lightweight cushioning support, soft materials, and durable design. Engineered to provide premium foot responsiveness for everyday streetwear, casual running, and training routines.`}
            </Text>
          </View>
        </View>
      </ScrollView>


      <View style={[styles.footerBar, { backgroundColor: colors.surface, borderTopColor: colors.borderLight }]}>
        <Button
          title="Add to Cart"
          onPress={() => handleAddToCart(true)}
          variant="outline"
          disabled={isOutOfStock}
          style={[styles.cartBtn, { backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.15)' : '#F1F5F9', borderColor: colors.primary }]}
        />
        <Button
          title="Buy Now"
          onPress={handleBuyNow}
          variant="primary"
          disabled={isOutOfStock}
          style={styles.buyBtn}
        />
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  headerTitle: {
    ...presets.h2,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  backBtn: {
    margin: 0,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 100, // height of footer
  },
  imageCard: {
    height: normalize(280),
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    paddingTop: 0,
    marginTop: -spacing.md,
  },
  shoeImage: {
    width: '100%',
    height: '100%',
  },
  infoSection: {
    padding: spacing.lg,
  },
  shoeFullName: {
    ...presets.h1,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  priceRatingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  amountText: {
    fontSize: normalize(22),
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    margin: 0,
    padding: 0,
    marginRight: -4,
  },
  ratingText: {
    fontSize: normalize(13),
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  reviewText: {
    color: colors.textSecondary,
    fontWeight: '400',
  },
  stockStatus: {
    ...presets.caption,
    fontWeight: 'bold',
    marginTop: spacing.xs,
  },
  inStock: {
    color: colors.success,
  },
  lowStock: {
    color: colors.warning,
  },
  outOfStock: {
    color: colors.error,
  },
  sizesSection: {
    marginTop: spacing.lg,
  },
  sectionTitle: {
    ...presets.body1,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  sizesScrollContent: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 4,
  },
  sizeCircle: {
    width: normalize(40),
    height: normalize(40),
    borderRadius: normalize(20),
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  sizeCircleActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  sizeText: {
    fontSize: normalize(13),
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  sizeTextActive: {
    color: '#FFFFFF',
  },
  descriptionSection: {
    marginTop: spacing.lg,
  },
  descriptionText: {
    ...presets.body2,
    color: colors.textSecondary,
    lineHeight: normalize(22),
  },
  footerBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: normalize(90),
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    paddingHorizontal: spacing.lg,
    paddingBottom: Platform.OS === 'ios' ? 24 : spacing.md,
    paddingTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  cartBtn: {
    flex: 1,
    height: normalize(48),
    backgroundColor: '#F1F5F9',
    borderColor: '#E2E8F0',
    borderRadius: normalize(12),
  },
  buyBtn: {
    flex: 1,
    height: normalize(48),
    borderRadius: normalize(12),
    backgroundColor: colors.primary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  errorText: {
    ...presets.body1,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  toastContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 115 : 105,
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: '#FFFFFF',
    borderRadius: normalize(8),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 4,
    zIndex: 9999,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  toastIcon: {
    margin: 0,
    marginRight: 4,
  },
  toastText: {
    fontSize: normalize(13),
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
  },
  toastClose: {
    margin: 0,
  },
});

export default ShoeDetails;
