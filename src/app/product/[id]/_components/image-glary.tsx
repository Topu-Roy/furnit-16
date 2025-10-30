"use client";

import { useState } from "react";
import type { api } from "@/trpc/server";
import Image from "next/image";
import { Button } from "@/components/ui/button";

type Props = { product: NonNullable<Awaited<ReturnType<typeof api.product.getProductById>>> };

export function Gallery({ product }: Props) {
  /* 1.  default to first variant */
  const [variantIdx, setVariantIdx] = useState(0);
  const variant = product.variants[variantIdx];

  /* 2.  default to first image of that variant */
  const [imgIdx, setImgIdx] = useState(0);
  const activeImg = variant.images[imgIdx]?.imageUrl ?? "/placeholder.svg";

  return (
    <div>
      {/* main image */}
      <div className="bg-muted mb-4 flex aspect-square items-center justify-center overflow-hidden rounded-lg">
        <Image
          src={activeImg}
          alt={product.title}
          width={1024}
          height={720}
          className="h-full w-full object-cover"
        />
      </div>

      {/* thumbnail strip */}
      {variant.images.length > 1 && (
        <div className="flex gap-2">
          {variant.images.map((img, i) => (
            <Button
              key={img.id}
              onClick={() => setImgIdx(i)}
              className={`ring-offset-background overflow-hidden rounded-md ring-offset-2 ${i === imgIdx ? "ring-primary ring-2" : ""}`}
            >
              <Image
                src={img.imageUrl}
                alt={product.title}
                width={96}
                height={96}
                className="h-24 w-24 object-cover"
              />
            </Button>
          ))}
        </div>
      )}

      {/* Variant selector */}
      {product.variants.length > 0 && (
        <div className="mb-6">
          <h3 className="text-foreground mb-3 font-semibold">Color</h3>
          <div className="flex gap-3">
            {product.variants.map((v, i) => (
              <Button
                key={v.id}
                variant={i === variantIdx ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setVariantIdx(i); // switch variant
                  setImgIdx(0); // reset to first image
                }}
              >
                {v.color}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
