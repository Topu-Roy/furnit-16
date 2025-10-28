import { cartRouter } from "@/server/api/routers/cart";
import { productRouter } from "@/server/api/routers/product";
import { userRouter } from "@/server/api/routers/user";
import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";

export const appRouter = createTRPCRouter({
  cart: cartRouter,
  product: productRouter,
  user: userRouter,
});

export type AppRouter = typeof appRouter;
export const createCaller = createCallerFactory(appRouter);
