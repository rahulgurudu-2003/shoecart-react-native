import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import authReducer from './slices/AuthSlice';
import shoesReducer from './slices/ShoesSlice';
import cartReducer from './slices/CartSlice';
import ordersReducer from './slices/OrdersSlice';

const shoesPersistConfig = {
  key: 'shoes_v4', // Bump this when changing default items in constants.ts without logging out
  storage: AsyncStorage,
};

const rootReducer = combineReducers({
  auth: authReducer,
  shoes: persistReducer(shoesPersistConfig, shoesReducer),
  cart: cartReducer,
  orders: ordersReducer,
});

const persistConfig = {
  key: 'root_v10',
  storage: AsyncStorage,
  whitelist: ['auth', 'cart', 'orders'], // Persist auth, cart, orders globally; shoes is persisted independently
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
