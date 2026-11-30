"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LogoMark } from "@/components/brand/Logo";

/* ===========================================================================
   پیش‌بارگذار برند — Brand Preloader
   انیمیشن کوتاه نشان شبکه داده ISDS هنگام ورود؛ فقط یک بار در هر نشست،
   حداکثر ۱٫۵ ثانیه، و برای کاربران reduced-motion به‌کلی رد می‌شود.
   وضعیت اولیه به‌صورت lazy از sessionStorage خوانده می‌شود (بدون SSR).
   =========================================================================== */

const SESSION_KEY = "isds-intro-played";

/** خواندن وضعیت اولیه — فقط سمت کلاینت اجرا می‌شود */
function readInitialShow(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== "1";
  } catch {
    return true;
  }
}

export function Preloader() {
  const [show, setShow] = useState(readInitialShow);

  useEffect(() => {
    if (!show) return;
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* دسترسی به storage محدود است؛ مشکلی ایجاد نمی‌کند */
    }
    const timer = window.setTimeout(() => setShow(false), 1500);
    return () => window.clearTimeout(timer);
  }, [show]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-dark"
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          aria-hidden="true"
        >
          {/* هاله پس‌زمینه */}
          <div className="absolute h-96 w-96 rounded-full bg-isds/20 blur-[110px]" />

          <div className="relative flex flex-col items-center gap-6">
            {/* نشان شبکه — گره‌ها با انیمیشن ورود */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="absolute inset-0 -z-10 rounded-3xl bg-isds/30 blur-2xl" />
              <LogoMark size={88} variant="white" />
            </motion.div>

            {/* نام‌واره ISDS */}
            <motion.span
              dir="ltr"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="font-latin text-2xl font-extrabold tracking-[0.3em] text-white"
            >
              ISDS
            </motion.span>

            {/* خط پیشرفت */}
            <div className="h-0.5 w-40 overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full rounded-full bg-gradient-to-l from-isds to-signal-green"
                initial={{ x: "100%" }}
                animate={{ x: "-100%" }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
                style={{ width: "100%" }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
