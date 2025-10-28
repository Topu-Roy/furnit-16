"use client";

import { useEffect, useState } from "react";
import { cartItemsAtom } from "@/state/cart/cart-store";
import { api } from "@/trpc/react";
import { useSetAtom } from "jotai";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

type CartItemProps = {
  productId: string;
  cartItemId: string;
};

export function CartItem({ productId, cartItemId }: CartItemProps) {
  const { data: product, isLoading } = api.product.getProductById.useQuery({ productId });
  const { mutate: deleteItem, isPending } = api.cart.deleteCartItem.useMutation();
  const utils = api.useUtils();
  const [quantity, setQuantity] = useState(1);
  const setCartItemAtom = useSetAtom(cartItemsAtom);

  useEffect(() => {
    setCartItemAtom(prev => prev.map(item => (item.id === cartItemId ? { ...item, quantity } : item)));
  }, [setCartItemAtom, cartItemId, quantity]);

  // helpers
  const mainImage = product?.variants[0]?.images.find(i => i.type === "DEFAULT")?.imageUrl ?? "";
  const unitPrice = (product?.discount ? product.price * (1 - product.discount) : product?.price) ?? 0;

  function increaseQuantity() {
    setQuantity(prev => prev + 1);
  }

  function reduceQuantity() {
    setQuantity(prev => (prev === 1 ? prev : prev - 1));
  }

  function removeItem() {
    deleteItem(
      { cartId: cartItemId },
      {
        onError(error) {
          toast.error(error.message ?? "Failed to remove item.");
        },
        onSuccess() {
          toast.success("Item removed.");

          // Update store
          setCartItemAtom(prev => prev.filter(item => item.id !== cartItemId));

          // Invalidate and refetch trpc
          void utils.cart.getAllCartItems.invalidate();
          void utils.cart.getAllCartItems.refetch();
          void utils.cart.getAllCartItemsWithProduct.invalidate();
          void utils.cart.getAllCartItemsWithProduct.refetch();
          void utils.cart.getCartItemCount.invalidate();
          void utils.cart.getCartItemCount.refetch();
        },
      }
    );
  }

  if (isLoading) return "Loading...";

  return (
    <div className={"bg-card flex w-full gap-4 rounded-lg border p-4 shadow-sm"}>
      {/* Image */}
      <div className="bg-muted relative h-24 w-24 shrink-0 overflow-hidden rounded-md">
        {mainImage ? (
          <Image
            height={720}
            width={1024}
            src={mainImage}
            alt={product?.title ?? ""}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="text-muted-foreground flex h-full w-full items-center justify-center text-xs">
            No img
          </div>
        )}
        {product?.discount && (
          <Badge variant="destructive" className="absolute top-1 left-1 h-5 px-1 text-xs">
            - {(product?.discount * 100).toFixed(0)}%
          </Badge>
        )}
      </div>

      {/* Details + actions */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm leading-tight font-semibold">{product?.title}</p>
              <p className="text-muted-foreground text-xs">
                {product?.variants[0]?.color} / {product?.category}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-destructive h-8 w-8"
              onClick={removeItem}
            >
              {isPending ? <Spinner /> : <Trash2 className="h-4 w-4" />}
            </Button>
          </div>

          {/* Rating */}
          {product?.rating && (
            <div className="mt-1 flex items-center gap-1">
              <span className="text-muted-foreground text-xs">★</span>
              <span className="text-xs">{product.rating.toFixed(1)}</span>
            </div>
          )}
        </div>

        {/* Footer: qty selector + price */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              disabled={quantity === 1}
              onClick={reduceQuantity}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center text-sm font-medium">{quantity}</span>
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={increaseQuantity}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold">${(unitPrice * quantity).toFixed(2)}</p>
            {product?.discount && (
              <p className="text-muted-foreground text-xs line-through">
                ${(product.price * quantity).toFixed(2)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
