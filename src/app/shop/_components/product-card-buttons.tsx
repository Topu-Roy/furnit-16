"use client";

import { useMemo } from "react";
import { api } from "@/trpc/react";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export function ProductCardButton({ productId }: { productId: string }) {
  const { mutate, isPending } = api.cart.addToCart.useMutation();
  const { data: cartItems } = api.cart.getAllCartItems.useQuery();
  const utils = api.useUtils();

  const isInCart = useMemo(() => {
    return cartItems?.some(item => item.Product.id === productId) ?? false;
  }, [cartItems, productId]);

  function addToCart() {
    if (isInCart) {
      toast.info("This product is already in your cart");
      return;
    }

    mutate(
      { productId },
      {
        onError(error) {
          toast.error(error.message ?? "Something went wrong.");
        },
        onSuccess(data) {
          if (data.status === "already_exist") {
            toast.info(`${data.cartItem.Product.title} is already in the cart.`);
          } else if (data.status === "item_added") {
            toast.success(`${data.cartItem.Product.title} is added to you cart.`);
            void utils.cart.getAllCartItems.invalidate();
            void utils.cart.getAllCartItems.refetch();
          }
        },
      }
    );
  }

  return (
    <>
      <Button
        onClick={addToCart}
        variant="outline"
        className="h-9 flex-1 gap-2 bg-transparent"
        aria-label="Add to cart"
        disabled={isInCart}
      >
        {isInCart ? (
          <>
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Added in cart</span>
            <span className="sm:hidden">Added</span>
          </>
        ) : isPending ? (
          <Spinner />
        ) : (
          <>
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Add to cart</span>
            <span className="sm:hidden">Cart</span>
          </>
        )}
      </Button>
      {/* // TODO */}
      <Button className="h-9 flex-1" aria-label="Buy now">
        Buy now
      </Button>
    </>
  );
}
