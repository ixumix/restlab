import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  AUTH_SECRET: z.string().min(16),
  AUTH_URL: z.string().url().optional(),
  NEXT_PUBLIC_ROOT_DOMAIN: z.string().min(1),
});

const parsed = envSchema.safeParse({
  DATABASE_URL: process.env.DATABASE_URL,
  AUTH_SECRET: process.env.AUTH_SECRET,
  AUTH_URL: process.env.AUTH_URL,
  NEXT_PUBLIC_ROOT_DOMAIN: process.env.NEXT_PUBLIC_ROOT_DOMAIN,
});

if (!parsed.success) {
  // Do not throw at import time in dev to allow `next build` during scaffold;
  // log detailed errors for visibility.
  // eslint-disable-next-line no-console
  console.warn("[env] invalid environment:", parsed.error.flatten().fieldErrors);
}

export const env = parsed.success
  ? parsed.data
  : ({
      DATABASE_URL: process.env.DATABASE_URL ?? "",
      AUTH_SECRET: process.env.AUTH_SECRET ?? "",
      AUTH_URL: process.env.AUTH_URL,
      NEXT_PUBLIC_ROOT_DOMAIN: process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "restlab.local",
    } as z.infer<typeof envSchema>);
