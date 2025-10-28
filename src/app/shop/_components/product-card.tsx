import type { Category, Color, ImageType } from "@/generated/prisma/enums";
import { Heart, Share2, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ProductCardButton } from "./product-card-buttons";

interface ProductCardProps {
  product: {
    category: Category;
    id: string;
    title: string;
    description: string;
    isLive: boolean;
    price: number;
    discount: number | null;
    rating: number | null;
    createdAt: Date;
    variants: {
      id: string;
      quantity: number;
      color: Color;
      images: { type: ImageType; id: string; imageUrl: string }[];
    }[];
    _count: { variants: number; reviews: number };
  };
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const mainImage =
    product.variants[0]?.images.find(i => i.type === "DEFAULT")?.imageUrl ??
    product.variants[0]?.images[0]?.imageUrl;

  const finalPrice = product.discount ? product.price * (1 - product.discount) : product.price;
  const hasReviews = product._count.reviews > 0;
  const displayRating = product.rating ?? 0;

  return (
    <Card
      className={cn(
        "group relative flex h-full flex-col overflow-hidden py-0! transition-all duration-300 hover:shadow-lg",
        className
      )}
    >
      {/* Image Container */}

      <div className="bg-muted relative aspect-square w-full overflow-hidden">
        {product.isLive && (
          <div className="absolute top-3 left-3 z-10">
            <Badge variant="default" className="flex h-6 items-center gap-1 px-2.5 text-xs font-medium">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
              Live
            </Badge>
          </div>
        )}

        <div className="absolute top-3 right-3 z-10 flex gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <Button
            size="icon"
            variant="secondary"
            className="h-8 w-8 rounded-full shadow-md transition-transform hover:scale-110"
            aria-label="Add to wishlist"
          >
            <Heart className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="h-8 w-8 rounded-full shadow-md transition-transform hover:scale-110"
            aria-label="Share product"
          >
            <Share2 className="h-4 w-4" />
          </Button>
        </div>

        <Link href={`/product/${product.id}`} key={product.id}>
          {mainImage ? (
            <Image
              src={mainImage || "/placeholder.svg"}
              alt={product.title}
              height={720}
              width={1024}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="text-muted-foreground flex h-full w-full items-center justify-center text-sm">
              No image available
            </div>
          )}
        </Link>
      </div>

      {/* Content Container */}
      <CardContent className="flex flex-1 flex-col justify-between gap-3 p-2 pb-4!">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary" className="text-xs font-medium">
            {product.category}
          </Badge>
          <span className="text-muted-foreground text-xs font-medium">
            {product._count.variants} {product._count.variants === 1 ? "variant" : "variants"}
          </span>
        </div>

        <div className="space-y-1">
          <h3 className="text-foreground line-clamp-2 text-sm leading-tight font-semibold">{product.title}</h3>
          <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed">{product.description}</p>
        </div>

        <div className="flex items-center gap-2 py-1">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map(star => (
              <Star
                key={star}
                className={cn(
                  "h-3.5 w-3.5 transition-colors",
                  star <= displayRating ? "fill-primary text-primary" : "fill-muted text-muted"
                )}
                aria-hidden="true"
              />
            ))}
          </div>

          {hasReviews ? (
            <div className="flex items-center gap-1">
              <span className="text-foreground text-xs font-semibold">{displayRating.toFixed(1)}</span>
              <span className="text-muted-foreground text-xs">({product._count.reviews})</span>
            </div>
          ) : (
            <span className="text-muted-foreground text-xs">No reviews</span>
          )}
        </div>

        {/* Spacer */}
        <Separator />

        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-foreground text-lg font-bold">${finalPrice.toFixed(2)}</span>
            {product.discount ? (
              <>
                <span className="text-muted-foreground text-xs line-through">${product.price.toFixed(2)}</span>
                <Badge variant="destructive" className="text-xs font-semibold">
                  -{(product.discount * 100).toFixed(0)}%
                </Badge>
              </>
            ) : null}
          </div>

          <div className="flex gap-2">
            <ProductCardButton productId={product.id} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
