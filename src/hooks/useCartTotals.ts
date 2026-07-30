import { useAppSelector } from './useAppSelector';

export const useCartTotals = () => {
  const cartItems = useAppSelector(state => state.cart.items);

  const subtotal = cartItems.reduce((acc, item) => {
    return acc + item.shoe.price * item.quantity;
  }, 0);

  // Delivery: Free if subtotal is > 5000, otherwise flat 99 (or 0 if cart is empty)
  const deliveryFee = subtotal === 0 ? 0 : subtotal > 5000 ? 0 : 99;

  const total = subtotal + deliveryFee;

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return {
    subtotal,
    deliveryFee,
    total,
    totalItemsCount,
  };
};
export default useCartTotals;
