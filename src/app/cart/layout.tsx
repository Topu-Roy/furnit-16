import { CartStoreProvider } from "@/state/cart/cart-store-provider";

export default function CartLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <CartStoreProvider>{children}</CartStoreProvider>;
}
