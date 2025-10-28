import { NuqsAdapter } from "nuqs/adapters/next/app";

export default function ShopLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <NuqsAdapter
        defaultOptions={{
          shallow: false,
        }}
      >
        {children}
      </NuqsAdapter>
    </>
  );
}
