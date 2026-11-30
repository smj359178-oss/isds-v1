"use client";

import { Link } from "react-router-dom";
import { ArrowLeft, MessagesSquare } from "lucide-react";
import { cx } from "@/lib/persian";
import { ParticleField } from "@/components/fx/ParticleField";
import { Magnetic } from "@/components/fx/SpotlightCard";
import { Container } from "./Section";
import { Reveal } from "./Reveal";

/* ===========================================================================
   نوار دعوت به همکاری — CTA Band
   زمینه سرمه‌ای با ذرات زنده، هاله نورانی و دکمه‌های مغناطیسی
   =========================================================================== */

export function CtaBand({
  title = "برای شروع همکاری با ما در ارتباط باشید",
  description = "برای بررسی قابلیت‌ها، دریافت مشاوره تخصصی یا بررسی سناریوی سازمانی خود، با تیم ISDS در ارتباط باشید.",
  primaryLabel = "تماس با ما",
  primaryHref = "/contact",
  secondaryLabel = "مشاهده محصولات",
  secondaryHref = "/products",
  className,
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
}) {
  return (
    <section
      aria-label="دعوت به همکاری"
      className={cx(
        "top-gradient-line relative overflow-hidden bg-gradient-to-l from-navy-dark via-navy to-navy-dark text-white",
        className
      )}
    >
      <ParticleField tone="white" density={7} seed={23} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[20%] h-72 w-72 rounded-full bg-isds/30 blur-[100px] motion-safe:animate-aurora-a" />
        <div className="absolute -bottom-28 left-[12%] h-72 w-72 rounded-full bg-royal/30 blur-[100px] motion-safe:animate-aurora-c" />
      </div>

      <Container className="relative py-16 sm:py-20">
        <Reveal className="flex flex-col items-center gap-8 text-center">
          <h2 className="type-h2 max-w-2xl text-glow">{title}</h2>
          <p className="type-body max-w-2xl text-white/75">{description}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <Link
                to={primaryHref}
                className="inline-flex h-12 min-w-44 items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-isds to-royal px-6 font-semibold text-white shadow-lg shadow-isds/40 transition-all hover:shadow-isds/60 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessagesSquare className="h-4.5 w-4.5" aria-hidden="true" />
                {primaryLabel}
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to={secondaryHref}
                className="inline-flex h-12 min-w-44 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-6 font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {secondaryLabel}
                <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
