import { auth, getServerAuthSession } from "@/auth/auth";
import { adminProcedure, createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";
import { headers } from "next/headers";
import { getUsersListInputSchema } from "../schema/user";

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
  getUsersList: adminProcedure.input(getUsersListInputSchema).query(async ({ input }) => {
    const hasPermission = await auth.api.userHasPermission({
      headers: await headers(),
      body: { permission: { user: ["list"] } },
    });

    if (!hasPermission.success) throw new TRPCError({ code: "UNAUTHORIZED", message: "User not authorized" });

    const users = await auth.api.listUsers({
      headers: await headers(),
      query: { limit: input.limit, sortBy: "createdAt", offset: input.offset, sortDirection: "desc" },
    });

    return users;
  }),
});
