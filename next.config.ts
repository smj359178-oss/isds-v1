import type { NextConfig } from "next";

/* ---------------------------------------------------------------------------
   نکته انتشار:
   - روی Vercel از بیلد استاندارد Next.js استفاده می‌شود (خروجی پیش‌فرض).
   - خروجی standalone فقط برای اجرای محلی/سرور اختصاصی تولید می‌شود.
     فعال‌بودن standalone روی Vercel باعث ۴۰۴ شدن همه مسیرهای اپ می‌شود.
--------------------------------------------------------------------------- */
const nextConfig: NextConfig = {
  ...(process.env.VERCEL ? {} : { output: "standalone" as const }),
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
