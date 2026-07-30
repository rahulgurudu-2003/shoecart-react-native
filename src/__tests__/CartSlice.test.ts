import cartReducer, {
  addToCart,
  removeFromCart,
  updateCartItemQuantity,
  clearCart,
} from '../redux/slices/CartSlice';
import { Shoe, CartItem } from '../utils/types';

const mockShoe: Shoe = {
  id: 'TEST-SHOE',
  brand: 'Nike',
  model: 'Test Air',
  price: 5000,
  sizes: [7, 8, 9],
  imageUri: null,
  stock: 10,
};

describe('Cart Slice Reducers', () => {
  it('should return initial state by default', () => {
    expect(cartReducer(undefined, { type: 'unknown' })).toEqual({ items: [] });
  });

  it('should add item to cart', () => {
    const item: CartItem = { shoe: mockShoe, selectedSize: 8, quantity: 1 };
    const state = cartReducer({ items: [] }, addToCart(item));
    expect(state.items.length).toBe(1);
    expect(state.items[0]).toEqual(item);
  });

  it('should increment quantity if same item/size is added', () => {
    const item: CartItem = { shoe: mockShoe, selectedSize: 8, quantity: 1 };
    let state = cartReducer({ items: [] }, addToCart(item));
    state = cartReducer(state, addToCart(item));
    expect(state.items.length).toBe(1);
    expect(state.items[0].quantity).toBe(2);
  });

  it('should remove item from cart', () => {
    const item1: CartItem = { shoe: mockShoe, selectedSize: 8, quantity: 1 };
    const item2: CartItem = { shoe: mockShoe, selectedSize: 9, quantity: 2 };
    const state = cartReducer({ items: [item1, item2] }, removeFromCart({ shoeId: 'TEST-SHOE', selectedSize: 8 }));
    expect(state.items.length).toBe(1);
    expect(state.items[0].selectedSize).toBe(9);
  });

  it('should update item quantity', () => {
    const item: CartItem = { shoe: mockShoe, selectedSize: 8, quantity: 1 };
    const state = cartReducer({ items: [item] }, updateCartItemQuantity({ shoeId: 'TEST-SHOE', selectedSize: 8, quantity: 5 }));
    expect(state.items[0].quantity).toBe(5);
  });

  it('should clear cart', () => {
    const item: CartItem = { shoe: mockShoe, selectedSize: 8, quantity: 1 };
    const state = cartReducer({ items: [item] }, clearCart());
    expect(state.items.length).toBe(0);
  });
});
