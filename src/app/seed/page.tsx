import { SeedDB } from "@/seed";

export default async function Seed() {
  const res = await SeedDB();

  return (
    <div>
      <pre>{JSON.stringify(res, null, 2)}</pre>
    </div>
  );
}
