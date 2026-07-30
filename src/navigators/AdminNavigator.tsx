import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AdminStackParamList } from './Types';
import AdminTabNavigator from './AdminTabNavigator';
import AddEditShoe from '../screens/Admin/AddEditShoe';
import AdminShoeDetails from '../screens/Admin/AdminShoeDetails';

const Stack = createNativeStackNavigator<AdminStackParamList>();

export const AdminNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="AdminTabs" component={AdminTabNavigator} />
      <Stack.Screen name="AddEditShoe" component={AddEditShoe} />
      <Stack.Screen name="AdminShoeDetails" component={AdminShoeDetails} />
    </Stack.Navigator>
  );
};

export default AdminNavigator;
