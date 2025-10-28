import { getServerAuthSession } from "@/auth/auth";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const userRouter = createTRPCRouter({
  getUserInfo: publicProcedure.query(async ({ ctx }) => {
    const session = await getServerAuthSession();

    if (!session) return null;

    const user = await ctx.db.user.findFirst({
      where: {
        id: session.user.id,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        image: true,
        _count: {
          select: {
            cartItems: true,
          },
        },
      },
    });

    return user;
  }),
});
