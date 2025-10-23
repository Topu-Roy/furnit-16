"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const avgRating =
    product.reviews.length > 0
      ? (product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length).toFixed(1)
      : 0;

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group cursor-pointer">
        <div className="bg-muted relative mb-4 aspect-square overflow-hidden rounded-lg">
          <img
            src={product.defaultImageUrl || "/placeholder.svg"}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <Button
            variant="ghost"
            size="icon"
            className="bg-background/80 hover:bg-background absolute top-3 right-3"
            onClick={e => {
              e.preventDefault();
              setIsFavorite(!isFavorite);
            }}
          >
            <Heart className={`h-5 w-5 ${isFavorite ? "fill-accent text-accent" : ""}`} />
          </Button>
        </div>
        <h3 className="text-foreground group-hover:text-primary line-clamp-2 font-semibold transition-colors">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-primary text-lg font-bold">${product.price}</span>
          {product.reviews.length > 0 && <span className="text-muted-foreground text-sm">★ {avgRating}</span>}
        </div>
        <p className="text-muted-foreground mt-1 text-sm">{product.category}</p>
      </div>
    </Link>
  );
}
