import { getServerAuthSession } from "@/auth/auth";
import { adminProcedure, createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";
import { object, string } from "zod";
import { tryCatch } from "@/lib/try-catch";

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

  getAllUsers: adminProcedure.query(async ({ ctx }) => {
    const users = await ctx.db.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        image: true,
      },
      take: 10, // TODO
    });

    return users;
  }),

  getTotalUsers: adminProcedure.query(async ({ ctx }) => {
    const count = await ctx.db.user.count();

    return count;
  }),

  removeAdmin: adminProcedure.input(object({ userId: string().nonempty() })).mutation(async ({ ctx, input }) => {
    const { data, error } = await tryCatch(
      Promise.all([
        ctx.db.user.findFirstOrThrow({ where: { id: input.userId } }),
        ctx.db.user.count({ where: { role: "ADMIN" } }),
      ])
    );

    if (error) {
      console.log(error.stack);
      throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
    }

    const [user, totalAdmins] = data;

    if (user.role !== "ADMIN") {
      throw new TRPCError({ code: "BAD_REQUEST", message: "User not an admin" });
    }

    if (totalAdmins == 1) {
      throw new TRPCError({ code: "FORBIDDEN", message: "At least on admin must remain" });
    }

    const updatedUser = await ctx.db.user.update({
      where: { id: ctx.user.id },
      data: { role: "USER" },
      select: { id: true },
    });

    return updatedUser;
  }),

  assignAdmin: adminProcedure.input(object({ userId: string().nonempty() })).query(async ({ ctx, input }) => {
    const { data: user, error } = await tryCatch(ctx.db.user.findFirstOrThrow({ where: { id: input.userId } }));

    if (error) {
      console.log(error.stack);
      throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
    }

    if (user.role === "ADMIN") {
      throw new TRPCError({ code: "BAD_REQUEST", message: "User is already an admin" });
    }

    const updatedUser = await ctx.db.user.update({
      where: { id: ctx.user.id },
      data: { role: "ADMIN" },
      select: { id: true },
    });

    return updatedUser;
  }),
});
