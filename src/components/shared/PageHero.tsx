"use client";

import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { cx } from "@/lib/persian";
import { ParticleField } from "@/components/fx/ParticleField";
import { Container } from "./Section";
import { Reveal } from "./Reveal";

/* ===========================================================================
   هیروی صفحات داخلی — PageHero
   زمینه سرمه‌ای عمیق با شبکه داده زنده (ذرات تعاملی)، شبکه خطوط،
   هاله‌های نورانی و پارالاکس ملایم هنگام اسکرول
   =========================================================================== */

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({
  items,
  tone = "white",
}: {
  items: BreadcrumbItem[];
  tone?: "white" | "navy";
}) {
  const isWhite = tone === "white";
  return (
    <nav aria-label="مسیر صفحه" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link
                  to={item.href}
                  className={cx(
                    "transition-colors hover:underline",
                    isWhite ? "text-white/70 hover:text-white" : "text-slate hover:text-navy"
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cx("font-medium", isWhite ? "text-white" : "text-navy")}
                >
                  {item.label}
                </span>
              )}
              {!isLast ? (
                <ChevronLeft
                  className={cx("h-3.5 w-3.5", isWhite ? "text-white/50" : "text-slate/60")}
                  aria-hidden="true"
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

interface PageHeroProps {
  breadcrumb?: BreadcrumbItem[];
  kicker?: string;
  title: string;
  latinTitle?: string;
  lead?: string;
  children?: ReactNode;
}

export function PageHero({
  breadcrumb,
  kicker,
  title,
  latinTitle,
  lead,
  children,
}: PageHeroProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  /* پارالاکس ملایم پس‌زمینه و محو تدریجی محتوا */
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <header ref={ref} className="relative overflow-hidden text-white">
      {/* پس‌زمینه: گرادیان برند + ذرات زنده + شبکه خطوط + هاله‌ها */}
      <div className="absolute inset-0 bg-gradient-to-bl from-navy-dark via-navy to-royal/90" />
      <motion.div style={{ y: reduce ? 0 : bgY }} className="absolute inset-0">
        <ParticleField tone="white" density={8} seed={17} />
        <div className="absolute inset-0 bg-grid-lines" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-28 right-[12%] h-80 w-80 rounded-full bg-isds/35 blur-[110px] motion-safe:animate-aurora-a" />
          <div className="absolute -bottom-32 left-[8%] h-96 w-96 rounded-full bg-royal/40 blur-[120px] motion-safe:animate-aurora-b" />
        </div>
      </motion.div>

      <Container className="relative py-16 sm:py-22 lg:py-26">
        {breadcrumb ? <Breadcrumb items={breadcrumb} /> : null}
        <motion.div style={{ opacity: reduce ? 1 : contentOpacity }} className="max-w-3xl">
          <Reveal>
            {kicker ? (
              <p className="type-caption font-latin mb-3 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-semibold uppercase tracking-[0.14em] text-[#9db1ff] backdrop-blur-sm">
                <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-signal-green" />
                {kicker}
              </p>
            ) : null}
            <h1 className="type-h1 text-glow">{title}</h1>
            {latinTitle ? (
              <p className="font-latin mt-3 text-lg font-semibold text-white/70" dir="ltr">
                {latinTitle}
              </p>
            ) : null}
            {lead ? <p className="type-lead mt-6 text-white/80">{lead}</p> : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </Reveal>
        </motion.div>
      </Container>

      {/* موج جداکننده پایین */}
      <svg
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full text-white"
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,64 L0,32 C240,0 480,8 720,24 C960,40 1200,56 1440,40 L1440,64 Z" opacity="0.35" />
        <path d="M0,64 L0,44 C300,16 560,20 840,34 C1100,46 1300,58 1440,52 L1440,64 Z" />
      </svg>
    </header>
  );
}
