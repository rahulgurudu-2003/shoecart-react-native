import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem } from '../../utils/types';
import { logout, deleteAccount } from './AuthSlice';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const { shoe, selectedSize, quantity } = action.payload;
      const existingItemIndex = state.items.findIndex(
        item => item.shoe.id === shoe.id && item.selectedSize === selectedSize
      );

      if (existingItemIndex !== -1) {
        // Increment quantity but limit to stock
        const newQty = state.items[existingItemIndex].quantity + quantity;
        state.items[existingItemIndex].quantity = Math.min(newQty, shoe.stock);
      } else {
        state.items.push(action.payload);
      }
    },
    removeFromCart: (
      state,
      action: PayloadAction<{ shoeId: string; selectedSize: number }>
    ) => {
      const { shoeId, selectedSize } = action.payload;
      state.items = state.items.filter(
        item => !(item.shoe.id === shoeId && item.selectedSize === selectedSize)
      );
    },
    updateCartItemQuantity: (
      state,
      action: PayloadAction<{ shoeId: string; selectedSize: number; quantity: number }>
    ) => {
      const { shoeId, selectedSize, quantity } = action.payload;
      const index = state.items.findIndex(
        item => item.shoe.id === shoeId && item.selectedSize === selectedSize
      );

      if (index !== -1) {
        if (quantity <= 0) {
          state.items.splice(index, 1);
        } else {
          // Limit quantity to stock
          state.items[index].quantity = Math.min(quantity, state.items[index].shoe.stock);
        }
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logout, (state) => {
      state.items = [];
    });
    builder.addCase(deleteAccount, (state) => {
      state.items = [];
    });
  },
});

export const { addToCart, removeFromCart, updateCartItemQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
