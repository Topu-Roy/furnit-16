import { array, enum as enum_, number, object, string } from "zod/v4";

export const getPaginatedProductsInputSchema = object({
  currentPage: number().positive(),
  perPage: number().positive(),
});

export const createProductInputSchema = object({
  createdBy: string().nonempty(),
  productTitle: string().nonempty(),
  description: string().nonempty(),
  price: number().positive(),
  discount: number().int().nonnegative().optional(),
  category: enum_(["CHAIR", "TABLE", "BED", "SOFA", "WARDROBE", "RACK", "LAMP"]),
});

export const imageSchema = object({
  type: enum_(["DEFAULT", "SECONDARY"]),
  imageUrl: string().nonempty(),
});

export const createProductVariantInputSchema = array(
  object({
    productId: string().nonempty(),
    quantity: number().int().positive(),
    color: enum_(["RED", "BROWN", "WHITE", "BLACK"]),
    images: array(imageSchema),
  })
);

export const updateProductInputSchema = object({
  productId: string().nonempty(),
  data: createProductInputSchema,
});

export const updateImageUrlInputSchema = object({
  imageUrl: string().nonempty(),
  productId: string().nonempty(),
});

export const createReviewInputSchema = object({
  productId: string().nonempty(),
  name: string().nonempty(),
  rate: number().int().min(1).max(5),
  description: string().nonempty(),
});
