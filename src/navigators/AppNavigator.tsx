import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppSelector } from '../hooks/useAppSelector';
import { RootStackParamList, UserStackParamList } from './Types';
import AuthNavigator from './AuthNavigator';
import AdminNavigator from './AdminNavigator';
import TabNavigator from './TabNavigator';
import ShoeDetails from '../screens/User/ShoeDetails';
import Settings from '../screens/User/Settings';
import { navigationTheme } from '../theme';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const UserStack = createNativeStackNavigator<UserStackParamList>();

// Nested stack to support pushing Details screen on top of bottom tabs
const UserFlowNavigator = () => {
  return (
    <UserStack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <UserStack.Screen name="UserTabs" component={TabNavigator} />
      <UserStack.Screen name="ShoeDetails" component={ShoeDetails} />
      <UserStack.Screen name="Settings" component={Settings} />
    </UserStack.Navigator>
  );
};

export const AppNavigator = () => {
  const { isAuthenticated, role } = useAppSelector(state => state.auth);

  return (
    <NavigationContainer theme={navigationTheme}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <RootStack.Screen name="AuthFlow" component={AuthNavigator} />
        ) : role === 'ADMIN' ? (
          <RootStack.Screen name="AdminFlow" component={AdminNavigator} />
        ) : (
          <RootStack.Screen name="UserFlow" component={UserFlowNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
