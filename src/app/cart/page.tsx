"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <div className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-foreground mb-8 text-3xl font-bold md:text-4xl">Shopping Cart</h1>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-muted rounded-lg p-12 text-center">
                <ShoppingCart className="text-muted-foreground mx-auto mb-4 h-16 w-16 opacity-50" />
                <h2 className="text-foreground mb-2 text-xl font-semibold">Your cart is empty</h2>
                <p className="text-muted-foreground mb-6">Add some beautiful furniture to get started!</p>
                <Link href="/shop">
                  <Button>Continue Shopping</Button>
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card border-border sticky top-24 rounded-lg border p-6">
                <h2 className="text-foreground mb-6 text-lg font-semibold">Order Summary</h2>
                <div className="border-border mb-6 space-y-4 border-b pb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">$0.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium">$0.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-medium">$0.00</span>
                  </div>
                </div>
                <div className="mb-6 flex justify-between">
                  <span className="text-foreground font-semibold">Total</span>
                  <span className="text-primary text-2xl font-bold">$0.00</span>
                </div>
                <Button className="mb-3 w-full" disabled>
                  Checkout
                </Button>
                <Link href="/shop">
                  <Button variant="outline" className="w-full bg-transparent">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
