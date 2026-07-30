import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Shoe } from '../../utils/types';
import { INITIAL_SHOE_INVENTORY } from '../../utils/constants';

interface ShoesState {
  items: Shoe[];
}

const initialState: ShoesState = {
  items: INITIAL_SHOE_INVENTORY,
};

const shoesSlice = createSlice({
  name: 'shoes',
  initialState,
  reducers: {
    addShoe: (state, action: PayloadAction<Omit<Shoe, 'id'>>) => {
      const newId = `SHOE-${Date.now()}`;
      state.items.unshift({
        ...action.payload,
        id: newId,
      });
    },
    updateShoe: (state, action: PayloadAction<Shoe>) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteShoe: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    decrementStock: (
      state,
      action: PayloadAction<{ shoeId: string; quantity: number }>
    ) => {
      const index = state.items.findIndex(item => item.id === action.payload.shoeId);
      if (index !== -1) {
        const shoe = state.items[index];
        shoe.stock = Math.max(0, shoe.stock - action.payload.quantity);
      }
    },
    resetInventory: (state) => {
      state.items = INITIAL_SHOE_INVENTORY;
    },
  },
});

export const { addShoe, updateShoe, deleteShoe, decrementStock, resetInventory } = shoesSlice.actions;
export default shoesSlice.reducer;
