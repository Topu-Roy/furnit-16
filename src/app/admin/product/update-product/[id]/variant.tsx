"use client";

import { imagesAtom, variantsAtom } from "@/state/variant/variant-store";
import { api } from "@/trpc/react";
import { useAtom, useAtomValue } from "jotai";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { VariantItem } from "./variant-item";

export function Variant({ productId }: { productId: string }) {
  const [variants, setVariants] = useAtom(variantsAtom);
  const images = useAtomValue(imagesAtom);
  const { mutate: createVariants, isPending } = api.product.createVariantsAndImages.useMutation();

  function addNewVariant() {
    setVariants(prev => [
      ...prev,
      {
        productId,
        variantId: crypto.randomUUID(),
        name: "",
        quantity: 0,
        color: "BLACK",
        images: [{ imageUrl: "", type: "DEFAULT" }],
      },
    ]);
  }

  function handleCreateVariants() {
    createVariants(
      variants.map(variant => ({
        ...variant,
        productId,
        images: images.filter(img => img.variantId === variant.variantId),
      })),
      {
        onError(error) {
          toast.error(error.message ?? "Failed to create variants.");
        },
        onSuccess(data) {
          toast.success(`${data.length} variants created successfully.`);
        },
      }
    );
  }

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <div className="flex w-full justify-between pb-4">
        <p className="text-2xl font-semibold">Variants</p>
        <Button onClick={addNewVariant}>Add variant</Button>
      </div>

      {variants.map((item, idx) => (
        <VariantItem key={item.variantId} variantId={item.variantId} variantIndex={idx + 1} />
      ))}

      <Button onClick={handleCreateVariants}>{isPending ? <Spinner /> : "Save"}</Button>
    </div>
  );
}
