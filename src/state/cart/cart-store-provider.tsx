"use client";

import { Provider } from "jotai";

export function CartStoreProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Provider>{children}</Provider>;
}
