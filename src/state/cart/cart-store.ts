import { atom } from "jotai";

export const cartItemsAtom = atom<{ id: string; quantity: number; price: number }[]>([]);

export const subTotalAtom = atom(get => {
  const cartItems = get(cartItemsAtom);
  return cartItems.reduce((sum, v) => v.price * v.quantity + sum, 0);
});

export const shippingAtom = atom(get => {
  const cartItems = get(cartItemsAtom);
  const totalItems = cartItems.reduce((sum, v) => v.quantity + sum, 0);
  return totalItems > 3 ? Math.round((totalItems / 3) * 10) : 10;
});

export const taxAtom = atom(get => {
  const cartItems = get(cartItemsAtom);

  return cartItems.reduce((sum, v) => {
    const tax = Math.round(v.price * 0.05 * v.quantity);
    return sum + tax;
  }, 0);
});

export const totalAtom = atom(get => {
  const subTotal = get(subTotalAtom);
  const shipping = get(shippingAtom);
  const tax = get(taxAtom);
  return subTotal + shipping + tax;
});
