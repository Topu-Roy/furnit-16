"use client";

import { useEffect } from "react";
import { cartItemsAtom } from "@/state/cart/cart-store";
import { api } from "@/trpc/react";
import { useAtom } from "jotai";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CartItem } from "./cart-item";

export function CartProducts() {
  const { data, isLoading } = api.cart.getAllCartItems.useQuery();
  const [cartItemAtom, setCartItemAtom] = useAtom(cartItemsAtom);

  useEffect(() => {
    if (data) {
      data.forEach(item => {
        const isAlreadyExist = cartItemAtom?.some(val => val.id === item.id) ?? false;

        if (!isAlreadyExist) {
          setCartItemAtom(prev =>
            prev ? [...prev, { id: item.id, price: item.Product.price, quantity: 0 }] : []
          );
        }
      });
    }
  }, [data, cartItemAtom, setCartItemAtom]);

  if (isLoading) return "Loading...";

  return (
    <>
      <div className="col-span-1 flex w-full flex-col gap-4 lg:col-span-2">
        {data?.map(item => (
          <CartItem key={item.id} cartItemId={item.id} productId={item.Product.id} />
        ))}

        {data && data.length < 1 ? (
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
        ) : null}
      </div>
    </>
  );
}
