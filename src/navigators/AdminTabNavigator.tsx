import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AdminTabParamList } from './Types';
import AdminHome from '../screens/Admin/AdminHome';
import AdminShoes from '../screens/Admin/AdminShoes';
import AdminOrders from '../screens/Admin/AdminOrders';
import AdminProfile from '../screens/Admin/AdminProfile';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator<AdminTabParamList>();

export const AdminTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#F1F5F9',
          height: Platform.OS === 'ios' ? 90 : 80,
          paddingBottom: Platform.OS === 'ios' ? 28 : 18,
          paddingTop: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.03,
          shadowRadius: 6,
          elevation: 4,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginBottom: 4,
        },
        tabBarIconStyle: {
          marginTop: 2,
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof MaterialCommunityIcons.glyphMap = 'home-outline';

          if (route.name === 'AdminDashboardTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'AdminShoesTab') {
            iconName = 'shoe-sneaker';
          } else if (route.name === 'AdminOrdersTab') {
            iconName = focused ? 'clipboard-text' : 'clipboard-text-outline';
          } else if (route.name === 'AdminProfileTab') {
            iconName = focused ? 'account' : 'account-outline';
          }

          return <MaterialCommunityIcons name={iconName} size={size + 2} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="AdminDashboardTab"
        component={AdminHome}
        options={{ tabBarLabel: 'Dashboard' }}
      />
      <Tab.Screen
        name="AdminShoesTab"
        component={AdminShoes}
        options={{ tabBarLabel: 'Shoes' }}
      />
      <Tab.Screen
        name="AdminOrdersTab"
        component={AdminOrders}
        options={{ tabBarLabel: 'Orders' }}
      />
      <Tab.Screen
        name="AdminProfileTab"
        component={AdminProfile}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

export default AdminTabNavigator;
