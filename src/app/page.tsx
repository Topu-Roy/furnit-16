import { Suspense } from "react";
import { api } from "@/trpc/server";
import { ArrowRight } from "lucide-react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";

export default async function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {/* Hero Section */}
      <section className="from-primary/5 to-accent/5 bg-gradient-to-br py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-foreground mb-6 text-4xl leading-tight font-bold md:text-5xl lg:text-6xl">
              Optimal organization meets exquisite design
            </h1>
            <p className="text-muted-foreground mb-8 text-lg">
              Transform your living spaces with our curated collection of premium, modern furniture designed for
              contemporary living.
            </p>
            <Link href="/shop">
              <Button size="lg" className="gap-2">
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <Suspense fallback={"Loading..."}>
        <Products />
      </Suspense>

      {/* Categories Section */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-foreground mb-12 text-3xl font-bold md:text-4xl">Shop by Category</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {["Seating", "Dining", "Storage"].map(category => (
              <Link key={category} href={`/shop?category=${category}`}>
                <div className="bg-card from-primary/10 to-accent/10 flex h-48 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br transition-shadow hover:shadow-lg">
                  <h3 className="text-foreground text-2xl font-semibold">{category}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">Ready to transform your space?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
            Explore our complete collection and find the perfect pieces for your home.
          </p>
          <Link href="/shop">
            <Button variant="secondary" size="lg">
              Browse All Products
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

async function Products() {
  "use cache: private";
  cacheLife("minutes");

  const featuredProducts = await api.product.getPaginatedProducts({
    currentPage: 1,
    perPage: 5,
  });

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-foreground mb-4 text-3xl font-bold md:text-4xl">Featured Collection</h2>
          <p className="text-muted-foreground">Discover our handpicked selection of premium furniture pieces</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
