import { createEnv } from "@t3-oss/env-nextjs";
import { enum as enum_, string, url } from "zod";

export const env = createEnv({
  server: {
    DATABASE_URL: url(),
    NODE_ENV: enum_(["development", "test", "production"]).default("development"),
    BETTER_AUTH_SECRET: string().nonempty(),
    BETTER_AUTH_URL: string().nonempty().url(),
    AUTH_GOOGLE_CLIENT_ID: string().nonempty(),
    AUTH_GOOGLE_SECRET: string().nonempty(),
    UPLOADTHING_TOKEN: string().nonempty(),
  },

  client: {},

  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
    NODE_ENV: process.env.NODE_ENV,
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
    AUTH_GOOGLE_CLIENT_ID: process.env.AUTH_GOOGLE_CLIENT_ID,
    AUTH_GOOGLE_SECRET: process.env.AUTH_GOOGLE_SECRET,
    UPLOADTHING_TOKEN: process.env.UPLOADTHING_TOKEN,
    // NEXT_PUBLIC_CLIENTVAR: process.env.NEXT_PUBLIC_CLIENTVAR,
  },

  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});
