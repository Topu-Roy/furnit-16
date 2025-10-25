"use client";

import { shippingAtom, subTotalAtom, taxAtom, totalAtom } from "@/state/cart/cart-store";
import { useAtomValue } from "jotai";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CheckoutSummary() {
  const subTotalAtomValue = useAtomValue(subTotalAtom);
  const shippingAtomValue = useAtomValue(shippingAtom);
  const taxAtomValue = useAtomValue(taxAtom);
  const totalAtomValue = useAtomValue(totalAtom);

  return (
    <div className="lg:col-span-1">
      <div className="bg-card border-border sticky top-24 rounded-lg border p-6">
        <h2 className="text-foreground mb-6 text-lg font-semibold">Order Summary</h2>
        <div className="border-border mb-6 space-y-4 border-b pb-6">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium">${subTotalAtomValue}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span className="font-medium">${shippingAtomValue}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax</span>
            <span className="font-medium">${taxAtomValue}</span>
          </div>
        </div>
        <div className="mb-6 flex justify-between">
          <span className="text-foreground font-semibold">Total</span>
          <span className="text-primary text-2xl font-bold">${totalAtomValue}</span>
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
  );
}
