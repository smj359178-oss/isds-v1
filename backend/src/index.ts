/* ===========================================================================
   نقطه ورود سرویس بک‌اند ISDS
   Express + Prisma — مسیر فعلی: POST /api/contact
   مسیر مهاجرت بعدی: NestJS (ساختار ماژولار آماده ارتقا است)
   =========================================================================== */

import { createApp } from "./app";
import { getEnv } from "./config/env";

const env = getEnv();
const app = createApp();

const server = app.listen(env.PORT, () => {
  console.log(`[backend] isds-backend listening on :${env.PORT} (${env.NODE_ENV})`);
});

/* خروج تمیز — بستن اتصال دیتابیس */
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
