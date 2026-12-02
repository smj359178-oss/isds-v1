/* ===========================================================================
   پیکربندی محیط — Environment Configuration
   همه مقادیر بیرونی فقط از طریق متغیرهای محیطی خوانده می‌شوند؛
   هیچ مقدار حساسی در کد یا مخزن وجود ندارد (الزام امنیتی پروژه).
   =========================================================================== */

import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3001),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  DATABASE_URL: z.string().min(1).default("file:../db/custom.db"),
  CORS_ORIGIN: z.string().default("http://localhost:3000"),
});

export type Env = z.infer<typeof envSchema>;

let cached: Env | null = null;

/** خواندن تنظیمات با اعتبارسنجی سخت‌گیرانه — یک‌بار و cache شده */
export function getEnv(): Env {
  if (cached) return cached;
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    throw new Error(
      `[config] متغیرهای محیطی نامعتبر است: ${parsed.error.issues
        .map((i) => `${i.path.join(".")} (${i.message})`)
        .join(", ")}`
    );
  }
  cached = parsed.data;
  return cached;
}

/** فهرست مبداهای مجاز CORS */
export function allowedOrigins(): string[] {
  return getEnv()
    .CORS_ORIGIN.split(",")
    .map((o) => o.trim())
    .filter(Boolean);
}
