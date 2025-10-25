import { addToCartInputSchema, getOrDeleteCartItemInputSchema } from "@/server/api/schema/cart";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";

export const cartRouter = createTRPCRouter({
  addToCart: protectedProcedure.input(addToCartInputSchema).mutation(async ({ ctx, input }) => {
    const data = await ctx.db.$transaction(async tx => {
      const isExist = await tx.cartItem.findFirst({
        where: {
          userId: ctx.user.id,
          productId: input.productId,
        },
        select: {
          id: true,
          userId: true,
          createdAt: true,
          Product: {
            select: {
              id: true,
              title: true,
            },
          },
        },
      });

      if (isExist) {
        return {
          status: "already_exist" as const,
          cartItem: isExist,
        };
      }

      const newCartItem = await tx.cartItem.create({
        data: {
          userId: ctx.user.id,
          productId: input.productId,
        },
        select: {
          id: true,
          userId: true,
          createdAt: true,
          Product: {
            select: {
              id: true,
              title: true,
            },
          },
        },
      });

      return {
        status: "item_added" as const,
        cartItem: newCartItem,
      };
    });

    return data;
  }),

  getAllCartItems: protectedProcedure.query(async ({ ctx }) => {
    const cartItems = await ctx.db.cartItem.findMany({
      where: {
        userId: ctx.user.id,
      },
      select: {
        id: true,
        createdAt: true,
        Product: {
          select: {
            id: true,
            price: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return cartItems;
  }),

  getAllCartItemsWithProduct: protectedProcedure.query(async ({ ctx }) => {
    const cartItems = await ctx.db.cartItem.findMany({
      where: {
        userId: ctx.user.id,
      },
      select: {
        id: true,
        createdAt: true,
        Product: {
          select: {
            id: true,
            category: true,
            createdAt: true,
            description: true,
            price: true,
            title: true,
            variants: {
              select: {
                id: true,
                color: true,
                quantity: true,
                images: {
                  select: {
                    id: true,
                    imageUrl: true,
                    type: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return cartItems;
  }),

  getCartItemCount: protectedProcedure.query(async ({ ctx }) => {
    const data = await ctx.db.user.findUniqueOrThrow({
      where: {
        id: ctx.user.id,
      },
      select: {
        id: true,
        _count: {
          select: {
            cartItems: true,
          },
        },
      },
    });

    return data;
  }),

  getCartItem: protectedProcedure.input(getOrDeleteCartItemInputSchema).query(async ({ ctx, input }) => {
    const item = await ctx.db.cartItem.findFirstOrThrow({
      where: {
        id: input.cartId,
      },
      select: {
        id: true,
        userId: true,
        productId: true,
        createdAt: true,
      },
    });

    return item;
  }),

  deleteCartItem: protectedProcedure.input(getOrDeleteCartItemInputSchema).mutation(async ({ ctx, input }) => {
    const item = await ctx.db.cartItem.delete({
      where: {
        id: input.cartId,
        userId: ctx.user.id,
      },
      select: {
        id: true,
      },
    });

    return item;
  }),
});
