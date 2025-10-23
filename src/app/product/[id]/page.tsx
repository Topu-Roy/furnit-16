"use client";

import { use, useState } from "react";
import { Heart, RotateCcw, Shield, Truck } from "lucide-react";
import Link from "next/link";
import { dummyProducts } from "@/lib/dummy-data";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";

export default function ProductPage({ params }: PageProps<"/product/[id]">) {
  const productId = use(params).id;
  const product = dummyProducts.find(p => p.id === productId);
  const [selectedVariant, setSelectedVariant] = useState(product?.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex flex-1 items-center justify-center">
          <p className="text-muted-foreground">Product not found</p>
        </div>
        <Footer />
      </div>
    );
  }

  const avgRating =
    product.reviews.length > 0
      ? (product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length).toFixed(1)
      : 0;

  const relatedProducts = dummyProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <div className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="text-muted-foreground mb-8 flex items-center gap-2 text-sm">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-foreground">
              Shop
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>

          <div className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Image Gallery */}
            <div>
              <div className="bg-muted mb-4 flex aspect-square items-center justify-center overflow-hidden rounded-lg">
                <img
                  src={product.imageUrls?.[selectedImageIndex] || product.defaultImageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              {product.imageUrls && product.imageUrls.length > 1 && (
                <div className="flex gap-2">
                  {product.imageUrls.map((url, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`h-20 w-20 overflow-hidden rounded-lg border-2 transition-colors ${
                        selectedImageIndex === idx ? "border-primary" : "border-border"
                      }`}
                    >
                      <img
                        src={url || "/placeholder.svg"}
                        alt={`View ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-6">
                <h1 className="text-foreground mb-4 text-3xl font-bold md:text-4xl">{product.name}</h1>
                <div className="mb-4 flex items-center gap-4">
                  <span className="text-primary text-3xl font-bold">${product.price}</span>
                  {product.reviews.length > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-lg">★ {avgRating}</span>
                      <span className="text-muted-foreground text-sm">({product.reviews.length} reviews)</span>
                    </div>
                  )}
                </div>
                <p className="text-muted-foreground">{product.description}</p>
              </div>

              {/* Variants */}
              {product.variants.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-foreground mb-3 font-semibold">Color</h3>
                  <div className="flex gap-3">
                    {product.variants.map(variant => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant)}
                        className={`rounded-lg border-2 px-4 py-2 transition-colors ${
                          selectedVariant?.id === variant.id
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary"
                        }`}
                      >
                        {variant.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <h3 className="text-foreground mb-3 font-semibold">Quantity</h3>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="border-border hover:bg-muted rounded-lg border px-4 py-2 transition-colors"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-lg font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="border-border hover:bg-muted rounded-lg border px-4 py-2 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="mb-8 flex gap-4">
                <Button size="lg" className="flex-1">
                  Add to Cart
                </Button>
                <Button variant="outline" size="lg" onClick={() => setIsFavorite(!isFavorite)}>
                  <Heart className={`h-5 w-5 ${isFavorite ? "fill-accent text-accent" : ""}`} />
                </Button>
              </div>

              {/* Info Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="bg-muted flex gap-3 rounded-lg p-4">
                  <Truck className="text-primary mt-0.5 h-5 w-5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold">Free Shipping</p>
                    <p className="text-muted-foreground text-xs">On orders over $500</p>
                  </div>
                </div>
                <div className="bg-muted flex gap-3 rounded-lg p-4">
                  <Shield className="text-primary mt-0.5 h-5 w-5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold">{product.warranty.duration} Month Warranty</p>
                    <p className="text-muted-foreground text-xs">Full coverage</p>
                  </div>
                </div>
                <div className="bg-muted flex gap-3 rounded-lg p-4">
                  <RotateCcw className="text-primary mt-0.5 h-5 w-5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold">30-Day Returns</p>
                    <p className="text-muted-foreground text-xs">No questions asked</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="border-border mb-16 grid grid-cols-1 gap-8 border-b pb-16 lg:grid-cols-3">
            <div>
              <h3 className="text-foreground mb-3 font-semibold">Specifications</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">SKU</dt>
                  <dd className="font-medium">{product.sku}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Weight</dt>
                  <dd className="font-medium">{product.weight} kg</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Dimensions</dt>
                  <dd className="font-medium">
                    {product.dimensions.length}×{product.dimensions.width}×{product.dimensions.height} cm
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="text-foreground mb-3 font-semibold">Warranty</h3>
              <p className="text-muted-foreground text-sm">{product.warranty.terms}</p>
            </div>

            <div>
              <h3 className="text-foreground mb-3 font-semibold">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {product.tags.map(tag => (
                  <span key={tag} className="bg-muted text-muted-foreground rounded-full px-3 py-1 text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="mb-16">
            <h2 className="text-foreground mb-8 text-2xl font-bold">Customer Reviews</h2>
            {product.reviews.length > 0 ? (
              <div className="space-y-6">
                {product.reviews.map((review, idx) => (
                  <div key={idx} className="border-border border-b pb-6 last:border-b-0">
                    <div className="mb-2 flex items-start justify-between">
                      <div>
                        <p className="text-foreground font-semibold">{review.reviewerName ?? "Anonymous"}</p>
                        <p className="text-muted-foreground text-sm">{review.date}</p>
                      </div>
                      <span className="text-lg">★ {review.rating}</span>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
            )}
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-foreground mb-8 text-2xl font-bold">Related Products</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
