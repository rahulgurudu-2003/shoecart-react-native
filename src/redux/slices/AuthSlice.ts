import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type UserRole = 'ADMIN' | 'USER';

export interface RegisteredUser {
  email: string;
  password?: string;
  role: UserRole;
  fullName?: string;
  avatarUri?: string;
}

interface AuthState {
  role: UserRole | null;
  isAuthenticated: boolean;
  userEmail: string | null;
  registeredUsers: { [emailKey: string]: RegisteredUser };
  isDarkMode: boolean;
  notificationsEnabled: boolean;
}

const initialState: AuthState = {
  role: null,
  isAuthenticated: false,
  userEmail: null,
  registeredUsers: {},
  isDarkMode: false,
  notificationsEnabled: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ email: string; role: UserRole }>) => {
      state.role = action.payload.role;
      state.userEmail = action.payload.email;
      state.isAuthenticated = true;
    },
    registerUser: (state, action: PayloadAction<RegisteredUser>) => {
      const emailKey = action.payload.email.trim().toLowerCase();
      const existingUser = state.registeredUsers[emailKey] || {};
      state.registeredUsers[emailKey] = {
        ...existingUser,
        ...action.payload,
        email: action.payload.email.trim(),
      };
      state.role = action.payload.role;
      state.userEmail = action.payload.email.trim();
      state.isAuthenticated = true;
    },
    resetPassword: (state, action: PayloadAction<{ email: string; newPassword: string }>) => {
      const emailKey = action.payload.email.trim().toLowerCase();
      if (state.registeredUsers[emailKey]) {
        state.registeredUsers[emailKey].password = action.payload.newPassword;
      }
    },
    deleteAccount: (state, action: PayloadAction<{ email: string }>) => {
      const emailKey = action.payload.email.trim().toLowerCase();
      delete state.registeredUsers[emailKey];
      state.role = null;
      state.userEmail = null;
      state.isAuthenticated = false;
    },
    setRole: (state, action: PayloadAction<UserRole>) => {
      state.role = action.payload;
    },
    setDarkMode: (state, action: PayloadAction<boolean>) => {
      state.isDarkMode = action.payload;
    },
    setNotificationsEnabled: (state, action: PayloadAction<boolean>) => {
      state.notificationsEnabled = action.payload;
    },
    logout: (state) => {
      state.role = null;
      state.userEmail = null;
      state.isAuthenticated = false;
    },
    clearAllUsers: (state) => {
      state.registeredUsers = {};
      state.role = null;
      state.userEmail = null;
      state.isAuthenticated = false;
    },
  },
});

export const {
  login,
  registerUser,
  resetPassword,
  deleteAccount,
  setRole,
  setDarkMode,
  setNotificationsEnabled,
  logout,
  clearAllUsers,
} = authSlice.actions;

export default authSlice.reducer;
