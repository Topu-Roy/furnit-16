import { VariantStoreProvider } from "@/state/variant/variant-store-provider";
import CreateProduct from "./create";
import { Variant } from "./variant";

export default function Demo() {
  return (
    <VariantStoreProvider>
      <CreateProduct />
      <Variant />
    </VariantStoreProvider>
  );
}
