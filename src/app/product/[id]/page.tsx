import { Suspense } from "react";
import { ProductCard } from "@/app/shop/_components/product-card";
import type { Category } from "@/generated/prisma/enums";
import { api } from "@/trpc/server";
import { Heart, RotateCcw, Shield, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ReviewCard } from "./_components/review-card";

export default async function ProductPage({ params }: PageProps<"/product/[id]">) {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="mx-auto max-w-7xl flex-1 px-4 pt-14 pb-8">
            <Skeleton className="h-[600px] w-full" />
          </main>
          <Footer />
        </div>
      }
    >
      <AsyncProductPage productId={id} />
    </Suspense>
  );
}

async function AsyncProductPage({ productId }: { productId: string }) {
  const product = await api.product.getProductById({ productId });
  const avgRating = product._count.reviews > 0 ? (product.rating ?? 0).toFixed(1) : "0";

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <div className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* ---------- Breadcrumb ---------- */}
          <div className="text-muted-foreground mb-8 flex items-center gap-2 text-sm">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-foreground">
              Shop
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.title}</span>
          </div>

          {/* ---------- Two-column layout ---------- */}
          <div className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* ---- Image gallery ---- */}
            <div>
              <div className="bg-muted mb-4 flex aspect-square items-center justify-center overflow-hidden rounded-lg">
                <Image
                  height={720}
                  width={1024}
                  src={product.variants[0]?.images[0]?.imageUrl ?? "/placeholder.svg"}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* ---- Product info ---- */}
            <div>
              <div className="mb-6">
                <h1 className="text-foreground mb-4 text-3xl font-bold md:text-4xl">{product.title}</h1>
                <div className="mb-4 flex items-center gap-4">
                  <span className="text-primary text-3xl font-bold">${product.price}</span>
                  {product._count.reviews > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-lg">★ {avgRating}</span>
                      <span className="text-muted-foreground text-sm">({product._count.reviews} reviews)</span>
                    </div>
                  )}
                </div>
                <p className="text-muted-foreground">{product.description}</p>
              </div>

              {/* ---- Variants ---- */}
              {product.variants.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-foreground mb-3 font-semibold">Color</h3>
                  <div className="flex gap-3">
                    {product.variants.map(v => (
                      <Button key={v.id} variant="outline" size="sm" className="rounded-lg px-4 py-2">
                        {v.color}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* ---- Quantity & CTA ---- */}
              <div className="mb-8 flex gap-4">
                <Button size="lg" className="flex-1">
                  Buy now
                </Button>
                <Button size="lg" variant={"outline"}>
                  Add to Cart
                </Button>
                <Button variant="outline" size="lg">
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              {/* ---- Info cards ---- */}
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
                    <p className="text-sm font-semibold">Warranty</p>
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

          {/* ---------- Reviews ---------- */}
          <div className="mb-16">
            <h2 className="text-foreground mb-4 text-2xl font-bold">Customer Reviews</h2>

            {product._count.reviews > 0 ? (
              <>
                <p className="text-muted-foreground pb-4 text-sm font-semibold">
                  {product._count.reviews} {product._count.reviews > 1 ? "reviews" : "review"}
                </p>

                {product.reviews.map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </>
            ) : (
              <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
            )}
          </div>

          {/* ---------- Related products ---------- */}
          <h2 className="text-foreground mb-4 text-2xl font-bold">Related products</h2>
          <Suspense fallback={"Loading..."}>
            <AsyncRelatedProducts category={product.category} />
          </Suspense>
        </div>
      </div>

      <Footer />
    </div>
  );
}

async function AsyncRelatedProducts({ category }: { category: Category }) {
  const relatedProducts = await api.product.getProductsByCategory({
    category,
  });

  return (
    <div className="grid grid-cols-4 gap-4">
      {relatedProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
