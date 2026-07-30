import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from 'react-native-paper';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { logout, deleteAccount } from '../../redux/slices/AuthSlice';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { formatCurrency } from '../../utils/formatters';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AdminTabParamList, AdminStackParamList } from '../../navigators/Types';
import { resetInventory } from '../../redux/slices/ShoesSlice';
import { Feather } from '@expo/vector-icons';


type Props = CompositeScreenProps<
  BottomTabScreenProps<AdminTabParamList, 'AdminDashboardTab'>,
  NativeStackScreenProps<AdminStackParamList>
>;

export const AdminHome: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const shoes = useAppSelector(state => state.shoes.items);
  const orders = useAppSelector(state => state.orders.items);
  const registeredUsers = useAppSelector(state => state.auth.registeredUsers) || {};
  const adminEmail = useAppSelector(state => state.auth.userEmail) || '';

  const totalUniqueShoes = shoes.length;
  const totalOrders = orders.length;
  const totalUsers = Object.keys(registeredUsers).length || 18;
  const totalRevenue = orders.reduce((acc, order) => acc + order.total, 0) || 124500;

  const handleLogoutPress = () => {
    Alert.alert(
      'Account Settings',
      'Choose an action for your account.',
      [
        {
          text: 'Logout',
          onPress: () => dispatch(logout()),
        },
        {
          text: 'Delete Account',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Delete Account',
              'Are you sure you want to delete your Admin account? This will erase your registration and log you out.',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Delete',
                  style: 'destructive',
                  onPress: () => {
                    dispatch(deleteAccount({ email: adminEmail }));
                  },
                },
              ]
            );
          },
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  const handleRefresh = () => {
    dispatch(resetInventory());
    Alert.alert('Database Reset', 'Shoe inventory reset to default local JPG assets!');
  };

  return (
    <View style={styles.container}>

      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Admin Dashboard</Text>
          <Text style={styles.headerSubtitle}>Welcome back, Admin 👋</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('AdminProfileTab')}
          style={styles.refreshBtn}
          activeOpacity={0.7}
        >
          <Feather name="menu" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.dashboardContent}>

        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <View style={styles.statsCard}>
              <Text style={styles.statsCategory}>Total Shoes</Text>
              <Text style={styles.statsValue}>{totalUniqueShoes}</Text>
            </View>
            <View style={styles.statsCard}>
              <Text style={styles.statsCategory}>Total Orders</Text>
              <Text style={styles.statsValue}>{totalOrders}</Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statsCard}>
              <Text style={styles.statsCategory}>Total Users</Text>
              <Text style={styles.statsValue}>{totalUsers}</Text>
            </View>
            <View style={styles.statsCard}>
              <Text style={styles.statsCategory}>Total Revenue</Text>
              <Text style={styles.statsValue}>{formatCurrency(totalRevenue)}</Text>
            </View>
          </View>
        </View>


        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsContainer}>

          <TouchableOpacity
            style={styles.actionRow}
            onPress={() => navigation.navigate('AddEditShoe')}
            activeOpacity={0.7}
          >
            <View style={styles.actionIconWrapper}>
              <Feather name="plus-square" size={20} color={colors.primary} />
            </View>
            <View style={styles.actionTextWrapper}>
              <Text style={styles.actionTitle}>Add New Shoe</Text>
              <Text style={styles.actionSubtitle}>Add a new shoe to the inventory</Text>
            </View>
            <Feather name="chevron-right" size={20} color="#94A3B8" />
          </TouchableOpacity>

          <View style={styles.divider} />


          <TouchableOpacity
            style={styles.actionRow}
            onPress={() => navigation.navigate('AdminOrdersTab')}
            activeOpacity={0.7}
          >
            <View style={styles.actionIconWrapper}>
              <Feather name="clipboard" size={20} color={colors.primary} />
            </View>
            <View style={styles.actionTextWrapper}>
              <Text style={styles.actionTitle}>View Orders</Text>
              <Text style={styles.actionSubtitle}>View all customer orders</Text>
            </View>
            <Feather name="chevron-right" size={20} color="#94A3B8" />
          </TouchableOpacity>

          <View style={styles.divider} />


          <TouchableOpacity
            style={styles.actionRow}
            onPress={() => navigation.navigate('AdminShoesTab')}
            activeOpacity={0.7}
          >
            <View style={styles.actionIconWrapper}>
              <Feather name="edit" size={20} color={colors.primary} />
            </View>
            <View style={styles.actionTextWrapper}>
              <Text style={styles.actionTitle}>Manage Shoes</Text>
              <Text style={styles.actionSubtitle}>Edit or delete existing shoes</Text>
            </View>
            <Feather name="chevron-right" size={20} color="#94A3B8" />
          </TouchableOpacity>
        </View>
      </View>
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
    paddingHorizontal: 24,
    paddingBottom: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 15,
    elevation: 8,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 15,
    color: '#E0E7FF',
    marginTop: 4,
  },
  refreshBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dashboardContent: {
    padding: 20,
    paddingBottom: 20,
  },
  statsGrid: {
    marginBottom: 20,
    marginTop: -8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statsCard: {
    flex: 0.48,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  statsLabel: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  statsCategory: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 2,
    textTransform: 'uppercase',
  },
  statsValue: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 16,
  },
  quickActionsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 4,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginBottom: 24,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  actionIconWrapper: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionTextWrapper: {
    flex: 1,
    marginLeft: 14,
    marginRight: 8,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginHorizontal: 12,
  },
  sectionHeader: {
    marginTop: 12,
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
});

export default AdminHome;
