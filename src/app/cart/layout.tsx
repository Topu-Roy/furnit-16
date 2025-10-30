import { Suspense } from "react";
import { getServerAuthSession } from "@/auth/auth";
import { CartStoreProvider } from "@/state/cart/cart-store-provider";
import { redirect } from "next/navigation";

export default async function CartLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await getServerAuthSession();

  if (!session?.user.id) redirect("/auth/sign-in");

  return (
    <Suspense>
      <CartStoreProvider>{children}</CartStoreProvider>
    </Suspense>
  );
}
