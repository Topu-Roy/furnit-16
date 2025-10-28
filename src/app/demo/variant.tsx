"use client";

import { variantsAtom } from "@/state/variant/variant-store";
import { useAtom } from "jotai";
import { Button } from "@/components/ui/button";
import { VariantItem } from "./variant-item";

export function Variant() {
  const [variants, setVariants] = useAtom(variantsAtom);

  function addNewVariant() {
    setVariants(prev => [
      ...prev,
      {
        productId: crypto.randomUUID(),
        variantId: crypto.randomUUID(),
        quantity: 0,
        color: "BLACK",
        images: [{ imageUrl: "", type: "DEFAULT" }],
      },
    ]);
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
    </div>
  );
}
