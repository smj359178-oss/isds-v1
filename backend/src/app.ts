/* ===========================================================================
   اپلیکیشن Express — میان‌افزار امنیتی و مسیرها
   امنیت: helmet، CORS سفارشی (allowlist)، محدودیت نرخ، اعتبارسنجی Zod،
   بدنه محدود، بدون افشای جزئیات خطاها در پاسخ
   =========================================================================== */

import express, { type Express } from "express";
import helmet from "helmet";
import cors from "cors";
import { getEnv, allowedOrigins } from "./config/env";
import { contactRouter } from "./modules/contact/contact.routes";

/* ---------------------------------------------------------------------------
   محدودیت نرخ ساده در حافظه — جلوگیری از اسپم (پنجره ۱۰ دقیقه، ۵ درخواست)
   برای استقرار چندنمونه‌ای، Redis جایگزین می‌شود.
--------------------------------------------------------------------------- */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimit(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void {
  const key =
    req.headers["x-forwarded-for"]?.toString().split(",")[0]?.trim() ||
    req.socket.remoteAddress ||
    "unknown";
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) {
    res.status(429).json({
      ok: false,
      error: "تعداد درخواست‌ها بیش از حد مجاز است. کمی بعد دوباره تلاش کنید.",
    });
    return;
  }
  list.push(now);
  hits.set(key, list);
  next();
}

/** مبدأ مجاز — فقط اگر در allowlist باشد */
function corsOrigin(origin: string | undefined, cb: (err: Error | null, origin?: string) => void): void {
  if (!origin || allowedOrigins().includes(origin)) {
    cb(null, origin);
  } else {
    cb(new Error("مبدأ غیرمجاز است"));
  }
}

export function createApp(): Express {
  const env = getEnv();
  const app = express();

  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use(helmet({ contentSecurityPolicy: false }));
  app.use(
    cors({
      origin: corsOrigin,
      methods: ["GET", "POST"],
      credentials: false,
      maxAge: 600,
    })
  );
  app.use(express.json({ limit: "32kb" }));

  /* سلامت سرویس */
  app.get("/health", (_req, res) => {
    res.json({ ok: true, service: "isds-backend", env: env.NODE_ENV });
  });

  /* مسیرهای API */
  app.use("/api", rateLimit, contactRouter);

  /* مسیر ناشناخته */
  app.use((_req, res) => {
    res.status(404).json({ ok: false, error: "مسیر یافت نشد." });
  });

  /* مدیریت خطاها — پیام عمومی، لاگ کامل فقط در سرور */
  app.use(
    (
      err: unknown,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction
    ) => {
      console.error("[backend] error:", err);
      res.status(500).json({
        ok: false,
        error: "خطای داخلی سرور. لطفاً بعداً تلاش کنید.",
      });
    }
  );

  return app;
}
