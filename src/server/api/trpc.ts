import { getServerAuthSession } from "@/auth/auth";
import { db } from "@/server/db";
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { ZodError } from "zod";
import { tryCatch } from "@/lib/try-catch";

export const createTRPCContext = async (opts: { headers: Headers }) => {
  return {
    db,
    ...opts,
  };
};

const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError: error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

export const createCallerFactory = t.createCallerFactory;
export const createTRPCRouter = t.router;

/**
 * Middleware for timing procedure execution and adding an artificial delay in development.
 *
 * You can remove this if you don't like it, but it can help catch unwanted waterfalls by simulating
 * network latency that would occur in production but not in local development.
 */
const timingMiddleware = t.middleware(async ({ next, path }) => {
  const start = Date.now();

  if (t._config.isDev) {
    // artificial delay in dev
    const waitMs = Math.floor(Math.random() * 400) + 100;
    await new Promise(resolve => setTimeout(resolve, waitMs));
  }

  const result = await next();

  const end = Date.now();
  console.log(`[TRPC] ${path} took ${end - start}ms to execute`);

  return result;
});

/**
 * Provides context for authenticationMiddleware (ctx)
 */
type AuthenticatedContext = {
  session: NonNullable<Awaited<ReturnType<typeof getServerAuthSession>>>["session"];
  user: NonNullable<Awaited<ReturnType<typeof getServerAuthSession>>>["user"];
};

const authenticationMiddleware = t.middleware(async ({ next }) => {
  const { data: session, error: sessionError } = await tryCatch(getServerAuthSession());

  if (sessionError) {
    console.error(sessionError);
    throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to check authentication" });
  }

  if (!session?.user.id || !session.session.id) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "User not authenticated" });
  }

  return await next({
    ctx: {
      session: session.session,
      user: session.user,
    } satisfies AuthenticatedContext,
  });
});

/**
 * Provides context for adminMiddleware (ctx)
 */
type AdminAuthenticationContext = {
  session: NonNullable<Awaited<ReturnType<typeof getServerAuthSession>>>["session"];
  user: NonNullable<Awaited<ReturnType<typeof getServerAuthSession>>>["user"];
};

const adminMiddleware = t.middleware(async ({ next }) => {
  const { data: session, error: sessionError } = await tryCatch(getServerAuthSession());

  console.log(session);

  if (sessionError) {
    console.error(sessionError);
    throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to check authentication" });
  }

  if (!session?.user.id || !session.session.id) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "User not authenticated" });
  }

  if (session.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });

  return await next({
    ctx: {
      session: session.session,
      user: session.user,
    } satisfies AdminAuthenticationContext,
  });
});

// Procedures
export const publicProcedure = t.procedure.use(timingMiddleware);
export const protectedProcedure = t.procedure.use(authenticationMiddleware);
export const adminProcedure = t.procedure.use(adminMiddleware);
