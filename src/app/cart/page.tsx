import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { CartProducts } from "./_components/cart-products";
import { CheckoutSummary } from "./_components/checkout-summary";

export default function CartPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Suspense>
        <Header />
      </Suspense>

      <div className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-foreground mb-8 text-3xl font-bold md:text-4xl">Shopping Cart</h1>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Cart Items */}
            <Suspense>
              <CartProducts />
            </Suspense>

            {/* Order Summary */}
            <CheckoutSummary />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
