import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Order } from '../../utils/types';

interface OrdersState {
  items: Order[];
}

const initialState: OrdersState = {
  items: [],
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    placeOrder: (state, action: PayloadAction<Order>) => {
      state.items.unshift(action.payload); // Add new order to the top
    },
    updateOrderStatus: (state, action: PayloadAction<{ id: string; status: Order['status'] }>) => {
      const order = state.items.find(o => o.id === action.payload.id);
      if (order) {
        order.status = action.payload.status;
      }
    },
    clearOrders: (state) => {
      state.items = [];
    },
    updateOrderAddress: (state, action: PayloadAction<{ id: string; address: string }>) => {
      const order = state.items.find(o => o.id === action.payload.id);
      if (order) {
        order.shippingAddress = action.payload.address;
      }
    },
  },
});

export const { placeOrder, updateOrderStatus, clearOrders, updateOrderAddress } = ordersSlice.actions;
export default ordersSlice.reducer;
