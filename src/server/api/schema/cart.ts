import { number, object, string } from "zod/v4";

export const addToCartInputSchema = object({
  productId: string().nonempty(),
  variantId: string().nonempty(),
  quantity: number().int().positive(),
});

export const getOrDeleteCartItemInputSchema = object({
  cartId: string().nonempty(),
});

export const updateCartItemQuantityInputSchema = object({
  cartId: string().nonempty(),
  quantity: number().int(),
});
