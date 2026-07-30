import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, ScrollView, TextInput, Alert, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useNavigation } from '@react-navigation/native';
import { Text, IconButton, Divider } from 'react-native-paper';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { updateOrderStatus, updateOrderAddress } from '../../redux/slices/OrdersSlice';
import { colors, useTheme } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { presets } from '../../theme/typography';
import { formatCurrency } from '../../utils/formatters';
import { getShoeImageSource } from '../../utils/constants';
import EmptyState from '../../components/EmptyState';
import { Order } from '../../utils/types';
import { Feather } from '@expo/vector-icons';

const STATUS_FILTERS = ['All Orders', 'Processing', 'Completed', 'Cancelled', 'Refunded'] as const;
type StatusFilter = typeof STATUS_FILTERS[number];

export const Orders: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const orders = useAppSelector(state => state.orders.items);
  const userEmail = useAppSelector(state => state.auth.userEmail);
  const [selectedFilter, setSelectedFilter] = useState<StatusFilter>('All Orders');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isFilterVisible, setIsFilterVisible] = useState(false);

  const [viewState, setViewState] = useState<'list' | 'details'>('list');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressInput, setAddressInput] = useState('');

  const selectedOrder = orders.find(o => o.id === selectedOrderId);

  const currentUserPrefix = userEmail ? userEmail.split('@')[0] : '';

  const filteredOrders = orders.filter(order => {
    const matchesUser = currentUserPrefix ? order.userName === currentUserPrefix : true;
    const matchesFilter = selectedFilter === 'All Orders' || order.status === selectedFilter;
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesUser && matchesFilter && matchesSearch;
  });

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Completed':
        return { bg: '#DCFCE7', text: '#16A34A' };
      case 'Processing':
        return { bg: '#FFEDD5', text: '#EA580C' };
      case 'Cancelled':
        return { bg: '#FEE2E2', text: '#DC2626' };
      case 'Refunded':
        return { bg: '#EEF2F6', text: '#64748B' };
      default:
        return { bg: '#F1F5F9', text: '#64748B' };
    }
  };

  const handleSelectOrder = (order: Order) => {
    setSelectedOrderId(order.id);
    setAddressInput(order.shippingAddress);
    setIsEditingAddress(false);
    setViewState('details');
  };

  const handleSaveAddress = () => {
    if (!addressInput.trim()) {
      Alert.alert('Error', 'Address cannot be empty.');
      return;
    }
    if (selectedOrderId) {
      dispatch(updateOrderAddress({ id: selectedOrderId, address: addressInput.trim() }));
      setIsEditingAddress(false);
      Alert.alert('Success', 'Shipping address updated successfully.');
    }
  };

  const handleCancelOrder = () => {
    Alert.alert(
      'Cancel Order',
      'Are you sure you want to cancel this order? This action cannot be undone.',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            if (selectedOrderId) {
              dispatch(updateOrderStatus({ id: selectedOrderId, status: 'Cancelled' }));
              Alert.alert('Order Canceled', 'Your order has been canceled.');
            }
          },
        },
      ]
    );
  };


  const getRelativeDateString = (dateStr: string, daysToAdd: number): string => {
    try {
      const parts = dateStr.split(' ');
      if (parts.length === 3) {
        const day = parseInt(parts[0], 10);
        const monthStr = parts[1];
        const year = parseInt(parts[2], 10);
        
        const months: { [key: string]: number } = {
          Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
          Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
          January: 0, February: 1, March: 2, April: 3, June: 5,
          July: 6, August: 7, September: 8, October: 9, November: 10, December: 11
        };
        
        const monthIndex = months[monthStr] !== undefined ? months[monthStr] : 0;
        const date = new Date(year, monthIndex, day);
        date.setDate(date.getDate() + daysToAdd);
        
        const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${date.getDate()} ${shortMonths[date.getMonth()]} ${date.getFullYear()}`;
      }
    } catch (e) {

    }
    return dateStr;
  };

  const renderTimeline = (order: Order) => {
    const isCompleted = order.status === 'Completed';
    const isCancelled = order.status === 'Cancelled' || order.status === 'Refunded';
    
    if (!isCompleted && !isCancelled) return null;
    
    const purchaseDate = order.date;
    
    if (isCompleted) {
      const shippedDate = getRelativeDateString(order.date, 1);
      const deliveredDate = getRelativeDateString(order.date, 3);
      
      return (
        <View style={styles.timelineContainer}>
          <Text style={styles.sectionHeading}>Order Tracking</Text>
          

          <View style={styles.timelineRow}>
            <View style={styles.timelineLeft}>
              <View style={[styles.timelineDot, styles.timelineDotActive]} />
              <View style={[styles.timelineLine, styles.timelineLineActive]} />
            </View>
            <View style={styles.timelineRight}>
              <Text style={styles.timelineTitle}>Purchased</Text>
              <Text style={styles.timelineSubtitle}>Purchased on {purchaseDate}</Text>
            </View>
          </View>


          <View style={styles.timelineRow}>
            <View style={styles.timelineLeft}>
              <View style={[styles.timelineDot, styles.timelineDotActive]} />
              <View style={[styles.timelineLine, styles.timelineLineActive]} />
            </View>
            <View style={styles.timelineRight}>
              <Text style={styles.timelineTitle}>Shipped</Text>
              <Text style={styles.timelineSubtitle}>Shipped on {shippedDate}</Text>
            </View>
          </View>


          <View style={styles.timelineRow}>
            <View style={styles.timelineLeft}>
              <View style={[styles.timelineDot, styles.timelineDotActive]} />
            </View>
            <View style={styles.timelineRight}>
              <Text style={styles.timelineTitle}>Delivered</Text>
              <Text style={styles.timelineSubtitle}>Delivery on {deliveredDate}</Text>
            </View>
          </View>
        </View>
      );
    } else {
      const canceledDate = getRelativeDateString(order.date, 1);
      const refundedDate = getRelativeDateString(order.date, 2);
      const isRefunded = order.status === 'Refunded';
      
      return (
        <View style={styles.timelineContainer}>
          <Text style={styles.sectionHeading}>Cancellation Tracking</Text>
          

          <View style={styles.timelineRow}>
            <View style={styles.timelineLeft}>
              <View style={[styles.timelineDot, styles.timelineDotActive]} />
              <View style={[styles.timelineLine, styles.timelineLineActive]} />
            </View>
            <View style={styles.timelineRight}>
              <Text style={styles.timelineTitle}>Purchase</Text>
              <Text style={styles.timelineSubtitle}>Purchased on {purchaseDate}</Text>
            </View>
          </View>


          <View style={styles.timelineRow}>
            <View style={styles.timelineLeft}>
              <View style={[styles.timelineDot, styles.timelineDotError]} />
              <View style={[styles.timelineLine, isRefunded ? styles.timelineLineError : styles.timelineLine]} />
            </View>
            <View style={styles.timelineRight}>
              <Text style={[styles.timelineTitle, styles.errorText]}>Canceled</Text>
              <Text style={styles.timelineSubtitle}>Canceled on {canceledDate}</Text>
            </View>
          </View>


          <View style={styles.timelineRow}>
            <View style={styles.timelineLeft}>
              <View style={[styles.timelineDot, isRefunded ? styles.timelineDotError : styles.timelineDot]} />
            </View>
            <View style={styles.timelineRight}>
              <Text style={[styles.timelineTitle, isRefunded && styles.errorText]}>Refunded</Text>
              <Text style={styles.timelineSubtitle}>
                {isRefunded ? `Refunded on ${refundedDate}` : 'Pending admin approval'}
              </Text>
            </View>
          </View>
        </View>
      );
    }
  };


  if (viewState === 'details' && selectedOrder) {
    const statusColors = getStatusColor(selectedOrder.status);
    const subtotal = selectedOrder.items.reduce((acc, i) => acc + (i.shoe.price * i.quantity), 0);
    const deliveryFee = 0;
    const total = subtotal + deliveryFee;

    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={colors.surface} />

        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight, paddingTop: insets.top + 12 }]}>
          <IconButton
            icon="arrow-left"
            size={24}
            iconColor={colors.textPrimary}
            onPress={() => {
              setViewState('list');
              setSelectedOrderId(null);
            }}
            style={[styles.backBtn, { backgroundColor: isDarkMode ? '#334155' : '#F1F5F9' }]}
          />
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Order Details</Text>
          <View style={{ width: 48 }} />
        </View>

        <ScrollView contentContainerStyle={styles.detailsScrollContent} showsVerticalScrollIndicator={false}>

          <View style={styles.detailsOrderHeader}>
            <View style={styles.headerInfoCol}>
              <Text style={[styles.detailsOrderId, { color: colors.textPrimary }]}>Order #{selectedOrder.id}</Text>
              <Text style={[styles.detailsOrderDate, { color: colors.textSecondary }]}>
                {selectedOrder.date} • {selectedOrder.time}
              </Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: statusColors.bg }]}>
              <Text style={[styles.statusText, { color: statusColors.text }]}>
                {selectedOrder.status}
              </Text>
            </View>
          </View>


          <Text style={[styles.sectionHeading, { color: colors.textPrimary }]}>Items</Text>
          {selectedOrder.items.map((item, idx) => (
            <View key={idx} style={[styles.itemDetailRow, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
              <View style={[styles.itemImageWrapper, { backgroundColor: isDarkMode ? '#334155' : colors.background }]}>
                <Image
                  source={getShoeImageSource(item.shoe.imageUri)}
                  style={styles.itemImage}
                  contentFit="contain"
                  transition={200}
                />
              </View>
              <View style={styles.itemInfo}>
                <Text style={[styles.itemBrandName, { color: colors.textPrimary }]}>{item.shoe.brand} {item.shoe.model}</Text>
                <View style={styles.itemSubRow}>
                  <Text style={[styles.itemSize, { color: colors.textSecondary }]}>Size: {item.selectedSize}</Text>
                  <Text style={[styles.itemPriceQty, { color: colors.textPrimary }]}>
                    {formatCurrency(item.shoe.price)}  x{item.quantity}
                  </Text>
                </View>
              </View>
            </View>
          ))}


          <Divider style={[styles.divider, { backgroundColor: colors.borderLight }]} />
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Subtotal</Text>
            <Text style={[styles.summaryValue, { color: colors.textPrimary }]}>{formatCurrency(subtotal)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Delivery</Text>
            <Text style={[styles.summaryValue, { color: colors.textPrimary }]}>Free</Text>
          </View>
          <Divider style={[styles.divider, { backgroundColor: colors.borderLight }]} />
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={[styles.totalLabel, { color: colors.textPrimary }]}>Total</Text>
            <Text style={[styles.totalValue, { color: colors.primary }]}>{formatCurrency(total)}</Text>
          </View>


          {renderTimeline(selectedOrder)}


          <Divider style={[styles.divider, { backgroundColor: colors.borderLight }]} />
          <View style={styles.shippingSection}>
            <View style={styles.shippingHeaderRow}>
              <Text style={[styles.sectionHeading, { color: colors.textPrimary }]}>Shipping Address</Text>
              {selectedOrder.status === 'Processing' && !isEditingAddress && (
                <TouchableOpacity onPress={() => setIsEditingAddress(true)}>
                  <Text style={[styles.editAddressLink, { color: colors.primary }]}>Change Location</Text>
                </TouchableOpacity>
              )}
            </View>

            {isEditingAddress ? (
              <View style={styles.editAddressContainer}>
                <TextInput
                  value={addressInput}
                  onChangeText={setAddressInput}
                  placeholder="Enter shipping address"
                  multiline
                  style={[styles.addressTextInput, { backgroundColor: colors.background, color: colors.textPrimary, borderColor: colors.border }]}
                />
                <View style={styles.editActionsRow}>
                  <TouchableOpacity onPress={() => setIsEditingAddress(false)} style={[styles.cancelAddressBtn, { borderColor: colors.border }]}>
                    <Text style={[styles.cancelAddressText, { color: colors.textSecondary }]}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleSaveAddress} style={[styles.saveAddressBtn, { backgroundColor: colors.primary }]}>
                    <Text style={styles.saveAddressText}>Save</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <Text style={[styles.shippingAddressText, { color: colors.textSecondary }]}>
                {selectedOrder.shippingAddress}
              </Text>
            )}
          </View>


          {selectedOrder.status === 'Processing' && (
            <TouchableOpacity onPress={handleCancelOrder} style={[styles.cancelOrderBtn, { borderColor: isDarkMode ? colors.error : '#FCA5A5', backgroundColor: isDarkMode ? 'rgba(239, 68, 68, 0.15)' : '#FFF5F5' }]}>
              <Text style={[styles.cancelOrderBtnText, { color: colors.error }]}>Cancel Order</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      </View>
    );
  }


  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={colors.surface} />

      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight, paddingTop: insets.top + 12 }]}>
        {isSearchActive ? (
          <View style={[styles.searchHeaderWrapper, { backgroundColor: isDarkMode ? '#334155' : '#F1F5F9' }]}>
            <Feather name="search" size={20} color={colors.textSecondary} style={{ marginRight: 8 }} />
            <TextInput
              style={[styles.searchHeaderTextOption, { color: colors.textPrimary }]}
              placeholder="Search order ID..."
              placeholderTextColor={colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
              autoCorrect={false}
              cursorColor={colors.primary}
              selectionColor={isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)'}
            />
            <TouchableOpacity onPress={() => { setIsSearchActive(false); setSearchQuery(''); }} style={styles.headerIconBtn}>
              <Feather name="x" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('CatalogTab')} style={[styles.headerIconBtn, { marginRight: spacing.sm }]}>
                <Feather name="arrow-left" size={24} color={colors.textPrimary} />
              </TouchableOpacity>
              <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>My Orders</Text>
            </View>
            <View style={styles.headerRight}>
              <TouchableOpacity activeOpacity={0.7} onPress={() => setIsSearchActive(true)} style={styles.headerIconBtn}>
                <Feather name="search" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
              <TouchableOpacity activeOpacity={0.7} onPress={() => setIsFilterVisible(prev => !prev)} style={[styles.headerIconBtn, isFilterVisible && { backgroundColor: colors.borderLight, borderRadius: 6 }]}>
                <Feather name="filter" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {isFilterVisible && (
        <View style={[styles.filterContainer, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight }]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
            {STATUS_FILTERS.map(filter => {
              const isActive = selectedFilter === filter;
              return (
                <TouchableOpacity
                  key={filter}
                  activeOpacity={0.8}
                  onPress={() => setSelectedFilter(filter)}
                  style={[
                    styles.filterTab,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    isActive && { backgroundColor: colors.primary, borderColor: colors.primary },
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      { color: colors.textSecondary },
                      isActive && { color: '#FFFFFF' },
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}


      <FlatList
        data={filteredOrders}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const statusColors = getStatusColor(item.status);
          const firstItem = item.items[0];
          const hasMore = item.items.length > 1;

          return (
            <View style={[styles.orderCard, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>

              <View style={styles.cardHeaderRow}>
                <Text style={[styles.orderId, { color: colors.textPrimary }]}>Order #{item.id}</Text>
                <View style={[styles.statusBadge, { backgroundColor: statusColors.bg }]}>
                  <Text style={[styles.statusText, { color: statusColors.text }]}>
                    {item.status}
                  </Text>
                </View>
              </View>


              <View style={styles.dateRow}>
                <IconButton icon="calendar-clock-outline" size={16} iconColor={colors.textSecondary} style={styles.dateIcon} />
                <Text style={[styles.orderDate, { color: colors.textSecondary }]}>{item.date} • {item.time}</Text>
              </View>


              {firstItem ? (
                <View style={[styles.productPreviewRow, { backgroundColor: isDarkMode ? colors.background : '#FAFAFA' }]}>
                  <View style={[styles.productImageWrapper, { backgroundColor: isDarkMode ? '#334155' : '#FFFFFF', borderColor: colors.borderLight }]}>
                    <Image
                      source={getShoeImageSource(firstItem.shoe.imageUri)}
                      style={styles.productImage}
                      contentFit="contain"
                      transition={200}
                    />
                  </View>
                  <View style={styles.productInfoCol}>
                    <Text style={[styles.productModelName, { color: colors.textPrimary }]} numberOfLines={1}>
                      {firstItem.shoe.brand} {firstItem.shoe.model}
                    </Text>
                    <Text style={[styles.productSizeQty, { color: colors.textSecondary }]}>
                      Size: {firstItem.selectedSize}  •  Qty: {firstItem.quantity}
                    </Text>
                    {hasMore && (
                      <Text style={[styles.hasMoreText, { color: colors.primary }]}>
                        + {item.items.length - 1} more item{item.items.length - 1 > 1 ? 's' : ''}
                      </Text>
                    )}
                  </View>
                  <Text style={[styles.productPrice, { color: colors.textPrimary }]}>
                    {formatCurrency(item.total)}
                  </Text>
                </View>
              ) : null}


              <View style={[styles.cardFooterRow, { borderTopColor: colors.borderLight }]}>
                <View style={styles.buyerInfo}>
                  <IconButton icon="account" size={16} iconColor={colors.textSecondary} style={styles.buyerIcon} />
                  <Text style={[styles.buyerName, { color: colors.textSecondary }]} numberOfLines={1}>
                    {item.userName || 'Customer'}
                  </Text>
                </View>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => handleSelectOrder(item)}
                  style={[styles.viewDetailsBtn, { backgroundColor: colors.primary }]}
                >
                  <Text style={styles.viewDetailsBtnText}>View Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <EmptyState
            title="No orders found"
            description="You don't have any purchase records matching this filter."
            icon="clipboard-text-off-outline"
          />
        }
      />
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
    alignItems: 'center',
    justifyContent: 'space-between',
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerIconBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchHeaderWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
    marginHorizontal: 4,
  },
  searchHeaderTextOption: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  backBtn: {
    margin: 0,
    marginLeft: -8,
  },
  filterContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  filterScroll: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  filterTab: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterTabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    ...presets.caption,
    color: colors.textSecondary,
    fontWeight: 'bold',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  orderCard: {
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
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    marginLeft: -6,
  },
  dateIcon: {
    margin: 0,
    padding: 0,
  },
  orderDate: {
    fontSize: 13,
    color: colors.textSecondary,
    marginLeft: -4,
  },
  productPreviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: '#FAFAFA',
    borderRadius: 8,
    padding: spacing.sm,
  },
  productImageWrapper: {
    width: 60,
    height: 60,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  productImage: {
    width: '90%',
    height: '90%',
  },
  productInfoCol: {
    flex: 1,
    marginLeft: spacing.md,
  },
  productModelName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  productSizeQty: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  hasMoreText: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: 'bold',
    marginTop: 2,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginLeft: spacing.xs,
  },
  cardFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    paddingTop: spacing.md,
  },
  buyerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: -6,
  },
  buyerIcon: {
    margin: 0,
    padding: 0,
  },
  buyerName: {
    fontSize: 13,
    color: colors.textSecondary,
    marginLeft: -4,
    maxWidth: 120,
  },
  viewDetailsBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  viewDetailsBtnText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  detailsScrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  detailsOrderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  headerInfoCol: {
    flex: 0.7,
  },
  detailsOrderId: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  detailsOrderDate: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
    marginTop: spacing.xs,
  },
  itemDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  itemImageWrapper: {
    width: 60,
    height: 60,
    backgroundColor: colors.background,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemImage: {
    width: '90%',
    height: '90%',
  },
  itemInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  itemBrandName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  itemSubRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  itemSize: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  itemPriceQty: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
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
    fontSize: 14,
    color: colors.textSecondary,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  totalRow: {
    marginTop: spacing.xs,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },

  timelineContainer: {
    marginTop: spacing.lg,
  },
  timelineRow: {
    flexDirection: 'row',
    minHeight: 60,
  },
  timelineLeft: {
    alignItems: 'center',
    width: 24,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#CBD5E1',
  },
  timelineDotActive: {
    backgroundColor: '#16A34A',
  },
  timelineDotError: {
    backgroundColor: '#DC2626',
  },
  timelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: '#E2E8F0',
    marginVertical: 4,
  },
  timelineLineActive: {
    backgroundColor: '#16A34A',
  },
  timelineLineError: {
    backgroundColor: '#DC2626',
  },
  timelineRight: {
    flex: 1,
    marginLeft: spacing.md,
    paddingBottom: spacing.md,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  timelineSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  errorText: {
    color: '#DC2626',
  },

  shippingSection: {
    marginTop: spacing.xs,
  },
  shippingHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  editAddressLink: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
  },
  shippingAddressText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  editAddressContainer: {
    marginTop: spacing.xs,
  },
  addressTextInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: spacing.sm,
    fontSize: 14,
    color: colors.textPrimary,
    minHeight: 60,
    textAlignVertical: 'top',
    backgroundColor: '#FAFAFA',
  },
  editActionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  cancelAddressBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  cancelAddressText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: 'bold',
  },
  saveAddressBtn: {
    backgroundColor: colors.primary,
    borderRadius: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  saveAddressText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  cancelOrderBtn: {
    borderWidth: 1,
    borderColor: '#FCA5A5',
    backgroundColor: '#FFF5F5',
    borderRadius: 12,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  cancelOrderBtnText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#DC2626',
  },
});

export default Orders;
