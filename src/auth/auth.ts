import "server-only";
import { cache } from "react";
import { env } from "@/env";
import { db } from "@/server/db";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { admin as adminPlugin } from "better-auth/plugins/admin";
import { passkey } from "better-auth/plugins/passkey";
import { headers } from "next/headers";

export const auth = betterAuth({
  appName: "Better Auth Demo",
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  socialProviders: {
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
    google: {
      clientId: env.AUTH_GOOGLE_CLIENT_ID,
      clientSecret: env.AUTH_GOOGLE_SECRET,
    },
  },
  user: {
    deleteUser: {
      enabled: true,
    },
  },
  plugins: [nextCookies(), passkey(), adminPlugin()],
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60, // 1 minute
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async user => {
          // Check if this is the first user
          const userCount = await db.user.count();

          return {
            data: {
              ...user,
              // Set role to admin if this is the first user
              role: userCount === 0 ? "admin" : "user",
            },
          };
        },
      },
    },
  },
});

export const getServerAuthSession = cache(async () => {
  return await auth.api.getSession({
    headers: await headers(),
  });
});
