import shoesReducer, {
  addShoe,
  updateShoe,
  deleteShoe,
  decrementStock,
} from '../redux/slices/ShoesSlice';
import { Shoe } from '../utils/types';

const initialShoe: Shoe = {
  id: 'SHOE-1',
  brand: 'Adidas',
  model: 'Running Lite',
  price: 3000,
  sizes: [8, 9],
  imageUri: null,
  stock: 5,
};

describe('Shoes Slice Reducers', () => {
  it('should add a shoe to items list', () => {
    const state = shoesReducer({ items: [] }, addShoe(initialShoe));
    expect(state.items.length).toBe(1);
    expect(state.items[0].brand).toBe('Adidas');
    expect(state.items[0].id).toBeDefined(); // generated ID
  });

  it('should update a shoe matching the ID', () => {
    const updatedShoe: Shoe = { ...initialShoe, price: 3500, stock: 10 };
    const state = shoesReducer({ items: [initialShoe] }, updateShoe(updatedShoe));
    expect(state.items[0].price).toBe(3500);
    expect(state.items[0].stock).toBe(10);
  });

  it('should delete a shoe matching the ID', () => {
    const state = shoesReducer({ items: [initialShoe] }, deleteShoe('SHOE-1'));
    expect(state.items.length).toBe(0);
  });

  it('should decrement stock for a shoe record', () => {
    const state = shoesReducer({ items: [initialShoe] }, decrementStock({ shoeId: 'SHOE-1', quantity: 2 }));
    expect(state.items[0].stock).toBe(3);
  });

  it('should not let stock decrement below zero', () => {
    const state = shoesReducer({ items: [initialShoe] }, decrementStock({ shoeId: 'SHOE-1', quantity: 10 }));
    expect(state.items[0].stock).toBe(0);
  });
});
