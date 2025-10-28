"use client";

import { Provider } from "jotai";

export function VariantStoreProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Provider>{children}</Provider>;
}
