import { db } from "@/server/db";
import { VariantStoreProvider } from "@/state/variant/variant-store-provider";
import { Variant } from "./variant";

export default async function UpdateProduct({ params }: PageProps<"/admin/product/update-product/[id]">) {
  const productId = (await params).id;

  const product = await db.product.findFirst({
    where: {
      id: productId,
    },
    select: {
      id: true,
    },
  });

  if (!product) {
    return "Product not found.";
  }

  return (
    <VariantStoreProvider>
      <Variant productId={product.id} />
    </VariantStoreProvider>
  );
}
