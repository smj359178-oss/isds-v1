/* ===========================================================================
   کلاینت Prisma — یکتا در کل فرایند (Singleton)
   =========================================================================== */

import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const logLevels: ("query" | "error" | "warn")[] =
  process.env.NODE_ENV === "production" ? ["error", "warn"] : ["query"];

export const db = globalForPrisma.prisma ?? new PrismaClient({ log: logLevels });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
