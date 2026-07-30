import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
};

export type AdminTabParamList = {
  AdminDashboardTab: undefined;
  AdminShoesTab: undefined;
  AdminOrdersTab: undefined;
  AdminProfileTab: undefined;
};

export type AdminStackParamList = {
  AdminTabs: NavigatorScreenParams<AdminTabParamList>;
  AddEditShoe: { shoeId?: string } | undefined;
  AdminShoeDetails: { shoeId: string };
};

export type UserTabParamList = {
  CatalogTab: undefined;
  CartTab: undefined;
  OrdersTab: undefined;
  ProfileTab: undefined;
};

export type UserStackParamList = {
  UserTabs: NavigatorScreenParams<UserTabParamList>;
  ShoeDetails: { shoeId: string };
  Settings: undefined;
};

export type RootStackParamList = {
  AuthFlow: NavigatorScreenParams<AuthStackParamList>;
  AdminFlow: NavigatorScreenParams<AdminStackParamList>;
  UserFlow: NavigatorScreenParams<UserStackParamList>;
};
