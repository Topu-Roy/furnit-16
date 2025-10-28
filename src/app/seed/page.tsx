import { SeedDB } from "@/seed";
import { db } from "@/server/db";

export default async function Seed() {
  const firstProduct = await db.product.findFirst();

  if (firstProduct) return null;

  const res = await SeedDB();

  return (
    <div>
      <pre>{JSON.stringify(res, null, 2)}</pre>
    </div>
  );
}
