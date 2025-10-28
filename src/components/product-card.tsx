import type { RouterOutputs } from "@/trpc/react";
import { Clock, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

type Color = { name: string; hex: string };
type Category = { id: string; name: string };
type ImageType = "PRIMARY" | "SECONDARY";

interface ProductCardProps {
  product: RouterOutputs["product"]["getPaginatedProducts"];
}

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage =
    product.variants[0]?.images.find(img => img.type === "PRIMARY")?.imageUrl ??
    product.variants[0]?.images[0]?.imageUrl ??
    "";

  const finalPrice = product.discount ? product.price * (1 - product.discount) : product.price;

  const avgRating =
    product.rating ??
    (product.reviews.length ? product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length : 0);

  const inStock = product.variants.some(v => v.quantity > 0);

  return (
    <Link href={`/product/${product.id}`}>
      <Card className="w-full max-w-sm shadow-sm transition-shadow hover:shadow-md">
        <CardHeader className="p-0">
          <div className="relative">
            <Image
              src={primaryImage}
              alt={product.title}
              height={1024}
              width={720}
              className="h-48 w-full rounded-t-md object-cover"
            />
            {!inStock && (
              <div className="bg-background/60 absolute inset-0 flex items-center justify-center rounded-t-md backdrop-blur-sm">
                <Badge variant="secondary">Out of stock</Badge>
              </div>
            )}
            {product.discount && (
              <Badge variant="destructive" className="absolute top-2 left-2">
                -{Math.round(product.discount * 100)}%
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="grid gap-3 p-4">
          <div className="flex items-center justify-between">
            <Badge variant="outline">{product.category.name}</Badge>
            <span className="text-muted-foreground flex items-center gap-1 text-xs">
              <Clock className="h-3 w-3" />
              {new Date(product.createdAt).toLocaleDateString()}
            </span>
          </div>

          <h3 className="text-lg leading-tight font-semibold">{product.title}</h3>
          <p className="text-muted-foreground line-clamp-2 text-sm">{product.description}</p>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-4 w-4",
                    i < Math.round(avgRating) ? "fill-primary text-primary" : "text-muted-foreground"
                  )}
                />
              ))}
            </div>
            <span className="text-muted-foreground text-xs">
              {avgRating.toFixed(1)} ({product._count.reviews} reviews)
            </span>
          </div>

          <div className="flex items-center gap-2">
            {product.variants.slice(0, 5).map(v => (
              <div
                key={v.id}
                title={v.color.name}
                className="border-border h-5 w-5 rounded-full border"
                style={{ backgroundColor: v.color.hex }}
              />
            ))}
            {product.variants.length > 5 && (
              <span className="text-muted-foreground text-xs">+{product.variants.length - 5}</span>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex items-center justify-between p-4 pt-0">
          <div>
            {product.discount && (
              <span className="text-muted-foreground text-sm line-through">${product.price.toFixed(2)}</span>
            )}
            <span className="text-xl font-bold">${finalPrice.toFixed(2)}</span>
          </div>
          {/* Add to cart button could go here */}
        </CardFooter>
      </Card>
    </Link>
  );
}
