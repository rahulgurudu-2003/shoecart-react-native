import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, ScrollView, StatusBar, TextInput as RNTextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Divider } from 'react-native-paper';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { updateOrderStatus } from '../../redux/slices/OrdersSlice';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { presets } from '../../theme/typography';
import { formatCurrency } from '../../utils/formatters';
import EmptyState from '../../components/EmptyState';
import { Order } from '../../utils/types';
import { Feather } from '@expo/vector-icons';
import { getShoeImageSource } from '../../utils/constants';
import { Text } from 'react-native';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AdminTabParamList, AdminStackParamList } from '../../navigators/Types';

type AdminOrdersNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<AdminTabParamList, 'AdminOrdersTab'>,
  NativeStackNavigationProp<AdminStackParamList>
>;

interface Props {
  navigation: AdminOrdersNavigationProp;
}

const STATUS_FILTERS = ['All Orders', 'Processing', 'Completed', 'Cancelled', 'Refunded'] as const;
type StatusFilter = typeof STATUS_FILTERS[number];

export const AdminOrders: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const orders = useAppSelector(state => state.orders.items);
  const [selectedFilter, setSelectedFilter] = useState<StatusFilter>('All Orders');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isFilterVisible, setIsFilterVisible] = useState(false);

  const toggleExpand = (orderId: string) => {
    setExpandedOrderId((prev: string | null) => (prev === orderId ? null : orderId));
  };

  const handleUpdateStatus = (id: string, status: Order['status']) => {
    dispatch(updateOrderStatus({ id, status }));
  };

  const filteredOrders = orders.filter(order => {
    const matchesFilter = selectedFilter === 'All Orders' || order.status === selectedFilter;
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Completed':
        return { bg: colors.successLight, text: colors.success };
      case 'Processing':
        return { bg: colors.warningLight, text: colors.warning };
      case 'Cancelled':
        return { bg: colors.errorLight, text: colors.error };
      case 'Refunded':
        return { bg: '#E2E8F0', text: '#475569' };
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />


      <View style={[styles.header, { paddingTop: insets.top + 12, paddingBottom: 12 }]}>
        {isSearchActive ? (
          <View style={styles.searchHeaderWrapper}>
            <Feather name="search" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <RNTextInput
              style={styles.searchHeaderTextOption}
              placeholder="Search order ID..."
              placeholderTextColor="rgba(255, 255, 255, 0.7)"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
              autoCorrect={false}
              cursorColor="#FFFFFF"
              selectionColor="rgba(255, 255, 255, 0.4)"
            />
            <TouchableOpacity onPress={() => { setIsSearchActive(false); setSearchQuery(''); }} style={styles.headerIconBtn}>
              <Feather name="x" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.goBack()} style={styles.headerIconBtn}>
              <Feather name="arrow-left" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Order Management</Text>
            <View style={styles.headerRight}>
              <TouchableOpacity activeOpacity={0.7} onPress={() => setIsSearchActive(true)} style={styles.headerIconBtn}>
                <Feather name="search" size={20} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity activeOpacity={0.7} onPress={() => setIsFilterVisible((prev: boolean) => !prev)} style={[styles.headerIconBtn, isFilterVisible && { backgroundColor: 'rgba(255, 255, 255, 0.15)', borderRadius: 6 }]}>
                <Feather name="filter" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {isFilterVisible && (
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
            {STATUS_FILTERS.map(filter => {
              const isActive = selectedFilter === filter;
              return (
                <TouchableOpacity
                  key={filter}
                  activeOpacity={0.8}
                  onPress={() => setSelectedFilter(filter)}
                  style={styles.filterTab}
                >
                  <Text
                    style={[
                      styles.filterText,
                      isActive && styles.filterTextActive,
                    ]}
                  >
                    {filter}
                  </Text>
                  {isActive && <View style={styles.activeIndicator} />}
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
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isExpanded = expandedOrderId === item.id;
          const statusColors = getStatusColor(item.status);
          const firstItem = item.items[0];
          const hasMultipleItems = item.items.length > 1;

          return (
            <View style={styles.orderCard}>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => toggleExpand(item.id)}
                style={styles.cardHeader}
              >
                <Text style={styles.orderId}>Order #{item.id}</Text>
                <View style={[styles.statusBadge, { backgroundColor: statusColors.bg }]}>
                  <Text style={[styles.statusText, { color: statusColors.text }]}>
                    {item.status}
                  </Text>
                </View>
              </TouchableOpacity>


              <View style={styles.dateTimeRow}>
                <Feather name="calendar" size={14} color="#64748B" />
                <Text style={styles.dateTimeText}>{item.date}  •  {item.time}</Text>
              </View>


              {firstItem ? (
                <View style={styles.cardMainRow}>
                  <View style={styles.imageContainer}>
                    <Image
                      source={getShoeImageSource(firstItem.shoe.imageUri)}
                      style={styles.cardProductImage}
                      contentFit="contain"
                      transition={200}
                    />
                  </View>
                  <View style={styles.cardProductInfo}>
                    <Text style={styles.productName} numberOfLines={1}>
                      {firstItem.shoe.brand} {firstItem.shoe.model}
                    </Text>
                    <Text style={styles.productDetails}>
                      Size: {firstItem.selectedSize}  •  Qty: {firstItem.quantity}
                    </Text>
                    {hasMultipleItems && (
                      <Text style={styles.moreItemsText}>
                        + {item.items.length - 1} more item{item.items.length - 1 > 1 ? 's' : ''}
                      </Text>
                    )}
                  </View>
                  <View style={styles.cardPriceContainer}>
                    <Text style={styles.cardPrice}>
                      {formatCurrency(item.total)}
                    </Text>
                  </View>
                </View>
              ) : null}


              <View style={styles.cardFooterRow}>
                <View style={styles.buyerContainer}>
                  <Feather name="user" size={14} color="#64748B" />
                  <Text style={styles.buyerNameText}>{item.userName || 'Guest User'}</Text>
                </View>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => toggleExpand(item.id)}
                  style={styles.viewDetailsBtn}
                >
                  <Text style={styles.viewDetailsBtnText}>
                    {isExpanded ? 'Hide Details' : 'View Details'}
                  </Text>
                </TouchableOpacity>
              </View>

              {isExpanded ? (
                <View style={styles.cardExpandedContent}>
                  <Divider style={styles.divider} />


                  <View style={[styles.tableRow, styles.tableHeader]}>
                    <Text style={[styles.tableCol, styles.colModel, styles.tableHeaderLabel]}>Item</Text>
                    <Text style={[styles.tableCol, styles.colSize, styles.tableHeaderLabel, styles.alignCenter]}>Size</Text>
                    <Text style={[styles.tableCol, styles.colSize, styles.tableHeaderLabel, styles.alignCenter]}>Qty</Text>
                    <Text style={[styles.tableCol, styles.colPrice, styles.tableHeaderLabel, styles.alignRight]}>Subtotal</Text>
                  </View>


                  {item.items.map((cartItem, idx) => (
                    <View key={idx} style={styles.tableRow}>
                      <Text style={[styles.tableCol, styles.colModel]} numberOfLines={1}>
                        {cartItem.shoe.brand} {cartItem.shoe.model}
                      </Text>
                      <Text style={[styles.tableCol, styles.colSize, styles.alignCenter]}>
                        {cartItem.selectedSize}
                      </Text>
                      <Text style={[styles.tableCol, styles.colSize, styles.alignCenter]}>
                        {cartItem.quantity}
                      </Text>
                      <Text style={[styles.tableCol, styles.colPrice, styles.alignRight]}>
                        {formatCurrency(cartItem.shoe.price * cartItem.quantity)}
                      </Text>
                    </View>
                  ))}

                  <Divider style={styles.divider} />


                  <View style={styles.shippingBox}>
                    <Text style={styles.shippingLabel}>Shipping Address</Text>
                    <Text style={styles.shippingVal}>{item.shippingAddress}</Text>
                  </View>

                  <Divider style={styles.divider} />


                  <Text style={styles.actionLabel}>Update Order Status</Text>
                  <View style={styles.actionBtnRow}>
                    <TouchableOpacity
                      onPress={() => handleUpdateStatus(item.id, 'Processing')}
                      style={[
                        styles.actionBtn,
                        item.status === 'Processing' && styles.actionBtnActiveProcessing,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.actionBtnText,
                          item.status === 'Processing' && styles.actionBtnTextActive,
                        ]}
                      >
                        Processing
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => handleUpdateStatus(item.id, 'Completed')}
                      style={[
                        styles.actionBtn,
                        item.status === 'Completed' && styles.actionBtnActiveCompleted,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.actionBtnText,
                          item.status === 'Completed' && styles.actionBtnTextActive,
                        ]}
                      >
                        Complete
                      </Text>
                    </TouchableOpacity>


                    {(item.status === 'Cancelled' || item.status === 'Refunded') && (
                      <TouchableOpacity
                        onPress={() => handleUpdateStatus(item.id, 'Refunded')}
                        style={[
                          styles.actionBtn,
                          item.status === 'Refunded' && styles.actionBtnActiveRefunded,
                        ]}
                        activeOpacity={0.8}
                      >
                        <Text
                          style={[
                            styles.actionBtnText,
                            item.status === 'Refunded' && styles.actionBtnTextActive,
                          ]}
                        >
                          Refund
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              ) : null}
            </View>
          );
        }}
        ListEmptyComponent={
          <EmptyState
            title="No orders found"
            description="There are currently no customer orders matching this status filter."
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
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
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
  filterContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterScroll: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 0,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
  filterTextActive: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 16,
    right: 16,
    height: 3,
    backgroundColor: colors.primary,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  listContent: {
    padding: 20,
    paddingBottom: 40,
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 4,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  dateTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  dateTimeText: {
    fontSize: 12,
    color: '#64748B',
    marginLeft: 6,
  },
  cardMainRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 12,
    alignItems: 'center',
  },
  imageContainer: {
    width: 80,
    height: 64,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  cardProductImage: {
    width: '90%',
    height: '90%',
  },
  cardProductInfo: {
    flex: 1,
    marginHorizontal: 12,
    justifyContent: 'center',
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  productDetails: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  moreItemsText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 2,
  },
  cardPriceContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  cardPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  cardFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 8,
  },
  buyerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buyerNameText: {
    fontSize: 13,
    color: '#64748B',
    marginLeft: 6,
    fontWeight: '500',
  },
  viewDetailsBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
  },
  viewDetailsBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  cardExpandedContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  divider: {
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  tableHeader: {
    backgroundColor: '#F8FAFC',
    borderRadius: 6,
    paddingHorizontal: 4,
    marginBottom: 4,
  },
  tableHeaderLabel: {
    fontWeight: '700',
    color: '#64748B',
    fontSize: 12,
  },
  tableCol: {
    fontSize: 12,
    color: '#0F172A',
  },
  colModel: {
    flex: 0.5,
  },
  colSize: {
    flex: 0.15,
  },
  colPrice: {
    flex: 0.2,
  },
  alignCenter: {
    textAlign: 'center',
  },
  alignRight: {
    textAlign: 'right',
  },
  shippingBox: {
    marginTop: 8,
  },
  shippingLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '700',
  },
  shippingVal: {
    fontSize: 13,
    color: '#0F172A',
    marginTop: 4,
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 8,
  },
  actionBtnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    height: 38,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtnText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '700',
  },
  actionBtnTextActive: {
    color: '#FFFFFF',
  },
  actionBtnActiveProcessing: {
    backgroundColor: colors.warning,
    borderColor: colors.warning,
  },
  actionBtnActiveCompleted: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  actionBtnActiveCancelled: {
    backgroundColor: colors.error,
    borderColor: colors.error,
  },
  actionBtnActiveRefunded: {
    backgroundColor: '#64748B',
    borderColor: '#64748B',
  },
  searchHeaderWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
    marginHorizontal: 12,
  },
  searchHeaderTextOption: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    paddingVertical: 0,
  },
});

export default AdminOrders;
