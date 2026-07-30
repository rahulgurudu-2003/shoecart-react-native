import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Alert, ScrollView, Modal, TextInput, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import { Image } from 'expo-image';
import { Text, IconButton, Divider } from 'react-native-paper';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { removeFromCart, updateCartItemQuantity, clearCart } from '../../redux/slices/CartSlice';
import { placeOrder } from '../../redux/slices/OrdersSlice';
import { decrementStock } from '../../redux/slices/ShoesSlice';
import { colors, useTheme } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { presets } from '../../theme/typography';
import { formatCurrency, formatDate, formatTime } from '../../utils/formatters';
import { DEFAULT_SHIPPING_ADDRESS, getShoeImageSource } from '../../utils/constants';
import { Order } from '../../utils/types';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
import useCartTotals from '../../hooks/useCartTotals';
import { useToast } from '../../components/Common/Toast';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserTabParamList, UserStackParamList } from '../../navigators/Types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<UserTabParamList, 'CartTab'>,
  NativeStackScreenProps<UserStackParamList>
>;

type CartStep = 'cart' | 'checkout' | 'success';

export const Cart: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const { showToast } = useToast();
  const cartItems = useAppSelector(state => state.cart.items);
  const shoesInventory = useAppSelector(state => state.shoes.items);
  const userEmail = useAppSelector(state => state.auth.userEmail);

  const [step, setStep] = useState<CartStep>('cart');
  const [placedOrderId, setPlacedOrderId] = useState<string>('');
  const [shippingAddress, setShippingAddress] = useState(DEFAULT_SHIPPING_ADDRESS);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressInput, setAddressInput] = useState('');

  const { subtotal, deliveryFee, total, totalItemsCount } = useCartTotals();

  const handleQtyChange = (shoeId: string, size: number, currentQty: number, change: number) => {
    const shoe = shoesInventory.find(item => item.id === shoeId);
    if (!shoe) return;

    const newQty = currentQty + change;
    if (newQty <= 0) {

      Alert.alert(
        'Remove Item',
        'Do you want to remove this item from your shopping cart?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Remove',
            style: 'destructive',
            onPress: () => {
              dispatch(removeFromCart({ shoeId, selectedSize: size }));
            },
          },
        ]
      );
    } else if (newQty > shoe.stock) {
      Alert.alert('Stock Limit', `Only ${shoe.stock} items are available in stock.`);
    } else {
      dispatch(updateCartItemQuantity({ shoeId, selectedSize: size, quantity: newQty }));
    }
  };

  const handleRemove = (shoeId: string, size: number) => {
    dispatch(removeFromCart({ shoeId, selectedSize: size }));
  };

  const handleContinueShopping = () => {
    setStep('cart');
    navigation.navigate('CatalogTab');
  };

  const handleViewOrders = () => {
    setStep('cart');
    navigation.navigate('OrdersTab');
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;


    for (const item of cartItems) {
      const dbShoe = shoesInventory.find(shoe => shoe.id === item.shoe.id);
      if (!dbShoe) {
        Alert.alert('Error', `Item ${item.shoe.brand} not found in inventory.`);
        return;
      }
      if (dbShoe.stock < item.quantity) {
        Alert.alert(
          'Out of Stock',
          `Sorry, ${item.shoe.brand} ${item.shoe.model} is out of stock (Requested: ${item.quantity}, Available: ${dbShoe.stock}).`
        );
        return;
      }
    }


    const newOrderId = `ORD${Date.now().toString().slice(-6)}`;
    const newOrder: Order = {
      id: newOrderId,
      date: formatDate(new Date()),
      time: formatTime(new Date()),
      items: [...cartItems],
      total,
      status: 'Processing',
      shippingAddress: shippingAddress,
      userName: userEmail ? userEmail.split('@')[0] : 'Guest User',
    };


    dispatch(placeOrder(newOrder));


    cartItems.forEach(item => {
      dispatch(decrementStock({ shoeId: item.shoe.id, quantity: item.quantity }));
    });

    setPlacedOrderId(newOrderId);
    dispatch(clearCart());
    setStep('success');
  };


  if (step === 'success') {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>

        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight, paddingTop: insets.top + 12 }]}>
          <IconButton
            icon="arrow-left"
            size={24}
            iconColor={colors.textPrimary}
            onPress={handleContinueShopping}
            style={styles.backBtn}
          />
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Order Placed</Text>
          <View style={{ width: 48 }} />
        </View>

        <View style={styles.successContainer}>
          <IconButton
            icon="check-circle"
            size={96}
            iconColor="#10B981"
            style={styles.successIcon}
          />
          <Text style={[styles.successTitle, { color: colors.textPrimary }]}>Order Placed Successfully!</Text>
          <Text style={[styles.successDesc, { color: colors.textSecondary }]}>
            Your order has been placed and will be processed soon.
          </Text>

          <View style={styles.orderIdCard}>
            <Text style={[styles.orderIdLabel, { color: colors.textSecondary }]}>Order ID</Text>
            <View style={styles.orderIdRow}>
              <Text style={[styles.orderIdValue, { color: colors.textPrimary }]}>#{placedOrderId}</Text>
              <IconButton
                icon="content-copy"
                size={20}
                iconColor={colors.primary}
                onPress={async () => {
                  await Clipboard.setStringAsync(placedOrderId);
                  showToast({
                    title: 'Copied',
                    message: 'Order ID copied to clipboard!',
                    type: 'success',
                  });
                }}
                style={styles.copyBtn}
              />
            </View>
          </View>
        </View>

        <View style={[styles.successFooter, { backgroundColor: colors.surface, borderTopColor: colors.borderLight }]}>
          <Button
            title="View Orders"
            onPress={handleViewOrders}
            variant="primary"
            style={styles.successBtn}
          />
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleContinueShopping}
            style={styles.continueBtn}
          >
            <Text style={[styles.continueBtnText, { color: colors.primary }]}>Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }


  if (cartItems.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>

        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight, paddingTop: insets.top + 12 }]}>
          <IconButton
            icon="arrow-left"
            size={24}
            iconColor={colors.textPrimary}
            onPress={() => navigation.navigate('CatalogTab')}
            style={styles.backBtn}
          />
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Cart</Text>
          <View style={{ width: 48 }} />
        </View>

        <View style={styles.emptyContainer}>
          <IconButton
            icon="cart-outline"
            size={100}
            iconColor={colors.primary}
            style={styles.emptyIcon}
          />
          <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>Your cart is empty</Text>
          <Text style={[styles.emptyDesc, { color: colors.textSecondary }]}>
            Looks like you haven't added any shoes yet.
          </Text>
        </View>

        <View style={[styles.emptyFooter, { backgroundColor: colors.surface, borderTopColor: colors.borderLight }]}>
          <Button
            title="Start Shopping"
            onPress={() => navigation.navigate('CatalogTab')}
            variant="primary"
            style={styles.emptyBtn}
          />
        </View>
      </View>
    );
  }


  if (step === 'checkout') {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>

        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight, paddingTop: insets.top + 12 }]}>
          <IconButton
            icon="arrow-left"
            size={24}
            iconColor={colors.textPrimary}
            onPress={() => setStep('cart')}
            style={styles.backBtn}
          />
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Checkout</Text>
          <View style={{ width: 48 }} />
        </View>

        <ScrollView contentContainerStyle={styles.checkoutScrollContent}>
          <Text style={[styles.checkoutSectionTitle, { color: colors.textPrimary }]}>Order Summary</Text>
          <View style={[styles.checkoutSummaryCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Items ({totalItemsCount})</Text>
              <Text style={[styles.summaryValue, { color: colors.textPrimary }]}>{formatCurrency(subtotal)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Delivery</Text>
              <Text style={[styles.summaryValue, { color: colors.textPrimary }]}>
                {deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}
              </Text>
            </View>
            <Divider style={[styles.divider, { backgroundColor: colors.borderLight }]} />
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={[styles.totalLabel, { color: colors.textPrimary }]}>Total</Text>
              <Text style={[styles.totalValue, { color: colors.primary }]}>{formatCurrency(total)}</Text>
            </View>
          </View>

          <View style={styles.addressSection}>
            <Text style={[styles.checkoutSectionTitle, { color: colors.textPrimary }]}>Shipping Address</Text>
            <View style={[styles.checkoutAddressCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.addressInfoRow}>
                <Text style={[styles.checkoutAddressText, { color: colors.textPrimary }]} numberOfLines={2}>
                  {shippingAddress}
                </Text>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    setAddressInput(shippingAddress);
                    setIsEditingAddress(true);
                  }}
                >
                  <Text style={[styles.changeAddressLink, { color: colors.primary }]}>Change</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>

        <Modal visible={isEditingAddress} transparent animationType="slide">
          <View style={styles.modalBg}>
            <View style={[styles.modalContainer, { backgroundColor: colors.surface }]}>
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Edit Shipping Address</Text>
              <TextInput
                style={[
                  styles.modalInput,
                  {
                    backgroundColor: isDarkMode ? '#334155' : '#F8FAFC',
                    color: colors.textPrimary,
                    borderColor: colors.border,
                  },
                ]}
                value={addressInput}
                onChangeText={setAddressInput}
                multiline
                numberOfLines={4}
                placeholder="Enter shipping address..."
                placeholderTextColor={colors.textMuted}
              />
              <View style={styles.modalActions}>
                <TouchableOpacity
                  onPress={() => setIsEditingAddress(false)}
                  style={[styles.modalCancelBtn, { borderColor: colors.border }]}
                >
                  <Text style={[styles.modalCancelText, { color: colors.textSecondary }]}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    if (addressInput.trim()) {
                      setShippingAddress(addressInput.trim());
                    }
                    setIsEditingAddress(false);
                  }}
                  style={[styles.modalSaveBtn, { backgroundColor: colors.primary }]}
                >
                  <Text style={styles.modalSaveText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        <View style={[styles.checkoutFooterCard, { backgroundColor: colors.surface, borderTopColor: colors.borderLight }]}>
          <Button
            title="Place Order"
            onPress={handleCheckout}
            variant="primary"
            style={styles.checkoutBtn}
          />
          <Text style={[styles.gatewayText, { color: colors.textSecondary }]}>(Payment gateway not implemented)</Text>
          <Text style={[styles.termsText, { color: colors.textSecondary }]}>
            By placing the order, you agree to our{' '}
            <Text style={[styles.termsLink, { color: colors.primary }]}>Terms & Conditions</Text>
          </Text>
        </View>
      </View>
    );
  }


  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={colors.surface} />

      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight, paddingTop: insets.top + 12 }]}>
        <IconButton
          icon="arrow-left"
          size={24}
          iconColor={colors.textPrimary}
          onPress={() => navigation.navigate('CatalogTab')}
          style={styles.backBtn}
        />
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Shopping Cart</Text>
        {totalItemsCount > 0 ? (
          <Text style={[styles.headerCount, { color: colors.primary, backgroundColor: colors.primaryLight }]}>{totalItemsCount} Items</Text>
        ) : (
          <View style={{ width: 48 }} />
        )}
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={item => `${item.shoe.id}-${item.selectedSize}`}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={[styles.itemRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate('ShoeDetails', { shoeId: item.shoe.id })}
              style={styles.itemClickableArea}
            >

              <View style={[styles.itemImageWrapper, { backgroundColor: isDarkMode ? '#334155' : colors.background }]}>
                <Image
                  source={getShoeImageSource(item.shoe.imageUri)}
                  style={styles.itemImage}
                  contentFit="contain"
                  transition={200}
                />
              </View>


              <View style={styles.itemDetails}>
                <Text style={[styles.brandText, { color: colors.textSecondary }]}>{item.shoe.brand}</Text>
                <Text style={[styles.modelText, { color: colors.textPrimary }]} numberOfLines={1}>
                  {item.shoe.model}
                </Text>
                <Text style={[styles.sizeText, { color: colors.textSecondary }]}>Size: {item.selectedSize}</Text>
                <Text style={[styles.priceText, { color: colors.primary }]}>{formatCurrency(item.shoe.price)}</Text>
              </View>
            </TouchableOpacity>


            <View style={styles.actionsColumn}>
              <IconButton
                icon="trash-can-outline"
                size={18}
                iconColor={colors.error}
                onPress={() => handleRemove(item.shoe.id, item.selectedSize)}
                style={styles.trashBtn}
              />
              <View style={[styles.qtyContainer, { backgroundColor: isDarkMode ? '#334155' : colors.background, borderColor: colors.border }]}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.qtyBtn}
                  onPress={() => handleQtyChange(item.shoe.id, item.selectedSize, item.quantity, -1)}
                >
                  <Text style={[styles.qtyBtnText, { color: colors.textPrimary }]}>-</Text>
                </TouchableOpacity>
                <Text style={[styles.qtyText, { color: colors.textPrimary }]}>{item.quantity}</Text>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.qtyBtn}
                  onPress={() => handleQtyChange(item.shoe.id, item.selectedSize, item.quantity, 1)}
                >
                  <Text style={[styles.qtyBtnText, { color: colors.textPrimary }]}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      <View style={[styles.cartFooter, { backgroundColor: colors.surface, borderTopColor: colors.borderLight }]}>
        <Button
          title="Proceed to Buy"
          onPress={() => setStep('checkout')}
          variant="primary"
          style={styles.checkoutBtn}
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
  headerCount: {
    ...presets.caption,
    fontWeight: 'bold',
    color: colors.primary,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  backBtn: {
    margin: 0,
    marginLeft: -8,
  },
  listContent: {
    padding: spacing.lg,
    paddingBottom: 100,
  },
  itemRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
  },
  itemClickableArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemImageWrapper: {
    width: 64,
    height: 64,
    backgroundColor: colors.background,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemImage: {
    width: '90%',
    height: '90%',
  },
  itemDetails: {
    flex: 1,
    marginLeft: spacing.md,
  },
  brandText: {
    ...presets.caption,
    color: colors.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  modelText: {
    ...presets.body2,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  sizeText: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  priceText: {
    ...presets.body2,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 4,
  },
  actionsColumn: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 72,
  },
  trashBtn: {
    margin: 0,
    padding: 0,
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  qtyBtn: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyBtnText: {
    ...presets.body1,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  qtyText: {
    ...presets.body2,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginHorizontal: 8,
  },
  divider: {
    marginVertical: spacing.md,
    backgroundColor: colors.borderLight,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  summaryLabel: {
    ...presets.body2,
    color: colors.textSecondary,
  },
  summaryValue: {
    ...presets.body2,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  totalRow: {
    marginTop: spacing.xs,
  },
  totalLabel: {
    ...presets.body1,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  totalValue: {
    ...presets.h2,
    fontWeight: 'bold',
    color: colors.primary,
  },
  checkoutBtn: {
    width: '100%',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: 80,
  },
  emptyIcon: {
    margin: 0,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    ...presets.h2,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  emptyDesc: {
    ...presets.body2,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  emptyFooter: {
    padding: spacing.lg,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  emptyBtn: {
    width: '100%',
  },

  checkoutScrollContent: {
    padding: spacing.lg,
    paddingBottom: 160,
  },
  checkoutSectionTitle: {
    ...presets.body1,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  checkoutSummaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  addressSection: {
    marginTop: spacing.lg,
  },
  checkoutAddressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  addressInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkoutAddressText: {
    flex: 0.8,
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  changeAddressLink: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  checkoutFooterCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    padding: spacing.md,
    alignItems: 'center',
  },
  gatewayText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 8,
  },
  termsText: {
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
  },
  termsLink: {
    color: colors.primary,
    textDecorationLine: 'underline',
  },

  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: 100,
  },
  successIcon: {
    margin: 0,
    marginBottom: spacing.md,
  },
  successTitle: {
    ...presets.h2,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  successDesc: {
    ...presets.body2,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: spacing.md,
    lineHeight: 20,
  },
  orderIdCard: {
    marginTop: spacing.xl,
    alignItems: 'center',
  },
  orderIdLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  orderIdValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: 4,
  },
  successFooter: {
    padding: spacing.lg,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    alignItems: 'center',
  },
  successBtn: {
    width: '100%',
  },
  continueBtn: {
    marginTop: spacing.md,
    paddingVertical: 4,
  },
  continueBtnText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: 'bold',
  },
  orderIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  copyBtn: {
    margin: 0,
    marginLeft: 4,
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalContainer: {
    width: '90%',
    borderRadius: 16,
    padding: spacing.lg,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  modalTitle: {
    ...presets.h2,
    fontWeight: 'bold',
    marginBottom: spacing.md,
  },
  modalInput: {
    width: '100%',
    borderRadius: 8,
    borderWidth: 1,
    padding: spacing.md,
    fontSize: 14,
    height: 100,
    textAlignVertical: 'top',
    marginBottom: spacing.lg,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.md,
  },
  modalCancelBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
  },
  modalCancelText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  modalSaveBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  modalSaveText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  cartFooter: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    padding: spacing.md,
    justifyContent: 'center',
  },
});

export default Cart;
