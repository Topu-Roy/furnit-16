import type { Color, ImageType } from "@/generated/prisma/enums";
import { atom } from "jotai";

type Image = {
  variantId: string;
  imageUrl: string;
  type: ImageType;
};

export type VariantAtom = {
  name: string;
  variantId: string;
  quantity: number;
  color: Color;
};

const defaultVariant = {
  variantId: crypto.randomUUID(),
  name: "",
  quantity: 0,
  color: "BLACK",
} satisfies VariantAtom;

export const variantsAtom = atom<VariantAtom[]>([defaultVariant]);
export const imagesAtom = atom<Image[]>([]);
