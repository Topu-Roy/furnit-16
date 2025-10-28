import { Category, Color, ImageType } from "@/generated/prisma/enums";
import { array, enum as enum_, number, object, string } from "zod/v4";

export const getPaginatedProductsInputSchema = object({
  currentPage: number().positive(),
  perPage: number().positive(),
});

export const createProductInputSchema = object({
  productTitle: string().max(150, "Title too long.").nonempty("Product title is too short."),
  description: string().nonempty("Description is required."),
  price: number().positive("Price must be a positive number."),
  discount: number()
    .int("Discount must be a whole number.")
    .max(100, "Percentage can't be greater than 100.")
    .nonnegative("Discount cannot be negative."),
  category: enum_(Category, "Please select a valid category."),
});

export const imageSchema = object({
  type: enum_(ImageType),
  imageUrl: string().nonempty(),
});

export const createVariantsAndImagesInputSchema = array(
  object({
    name: string().nonempty(),
    productId: string().nonempty(),
    quantity: number().int().positive(),
    color: enum_(Color),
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
