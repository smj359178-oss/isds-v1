"use client";

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, PackageSearch } from "lucide-react";
import { Container } from "@/components/shared/Section";
import { ParticleField } from "@/components/fx/ParticleField";
import { AuroraBackdrop } from "@/components/fx/AuroraBackdrop";
import { Magnetic } from "@/components/fx/SpotlightCard";
import { usePageMeta } from "@/components/router/usePageMeta";

/* صفحه یافت نشد — 404 با پس‌زمینه زنده برند */
export function NotFoundPage() {
  usePageMeta("صفحه یافت نشد");
  return (
    <div className="relative overflow-hidden bg-navy-dark text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark via-navy/60 to-navy-dark" />
      <AuroraBackdrop intensity="soft" />
      <ParticleField tone="white" density={8} seed={77} />

      <Container className="relative flex min-h-[62vh] flex-col items-center justify-center gap-6 py-24 text-center">
        {/* عدد ۴۰۴ با گرادیان برند */}
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          dir="ltr"
          className="font-latin text-7xl font-black tracking-tight sm:text-8xl"
        >
          <span className="text-gradient-isds">404</span>
        </motion.p>

        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/5"
        >
          <PackageSearch className="h-8 w-8 text-isds" aria-hidden="true" />
        </motion.span>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="type-caption font-latin font-semibold uppercase tracking-[0.14em] text-[#9db1ff]"
        >
          Page Not Found
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="type-h2 text-glow"
        >
          صفحه مورد نظر پیدا نشد
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="type-body max-w-xl text-white/75"
        >
          آدرس وارد‌شده در سایت وجود ندارد یا تغییر کرده است. از ناوبری اصلی استفاده کنید
          یا به صفحه اصلی بازگردید.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          <Magnetic>
            <Link
              to="/"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-l from-isds to-royal px-6 font-semibold text-white shadow-lg shadow-isds/40 transition-all hover:shadow-isds/60 hover:brightness-110"
            >
              <Home className="h-4.5 w-4.5" aria-hidden="true" />
              بازگشت به خانه
            </Link>
          </Magnetic>
        </motion.div>
      </Container>
    </div>
  );
}
