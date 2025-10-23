import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { dummyProducts } from "@/lib/dummy-data"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function Home() {
  const featuredProducts = dummyProducts.slice(0, 4)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Optimal organization meets exquisite design
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Transform your living spaces with our curated collection of premium, modern furniture designed for
              contemporary living.
            </p>
            <Link href="/shop">
              <Button size="lg" className="gap-2">
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Collection</h2>
            <p className="text-muted-foreground">Discover our handpicked selection of premium furniture pieces</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["Seating", "Dining", "Storage"].map((category) => (
              <Link key={category} href={`/shop?category=${category}`}>
                <div className="bg-card rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-48 flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                  <h3 className="text-2xl font-semibold text-foreground">{category}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to transform your space?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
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
  )
}
