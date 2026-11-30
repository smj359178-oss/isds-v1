'use client';

/* ===========================================================================
   صفحه خانه ISDS — HomePage (نسخه ویترینی)
   ساختار: هیرو سینمایی (ذرات تعاملی + هاله نورانی + نمایش کلمه‌به‌کلمه +
   ماک‌آپ داشبورد زنده + آمار شمارنده + نوار متحرک)، تبدیل CAPEX→OPEX با
   جریان انیمیشنی، سه سطح بهره‌برداری، محصولات نورافکن، خدمات تیره، آموزش،
   ارزش‌های بنیادین شیشه‌ای، مخاطبان و نوار دعوت
   =========================================================================== */

import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  Building2,
  GraduationCap,
  MessagesSquare,
  PenTool,
  Presentation,
  Recycle,
  Server,
  Settings2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";

import { cx } from "@/lib/persian";
import { Container, Section, SectionHeading } from "@/components/shared/Section";
import { FeatureCard, StepCard, CheckItem } from "@/components/shared/cards";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { NumberingRing } from "@/components/brand/SectionNumber";
import { ProductCard } from "@/components/sections/products/ProductCard";
import { ParticleField } from "@/components/fx/ParticleField";
import { AuroraBackdrop } from "@/components/fx/AuroraBackdrop";
import { Magnetic, TiltCard } from "@/components/fx/SpotlightCard";
import { Marquee } from "@/components/fx/Marquee";
import { Counter } from "@/components/fx/Counter";
import { TextReveal } from "@/components/fx/TextReveal";
import { usePageMeta } from "@/components/router/usePageMeta";

import { SITE } from "@/data/site";
import { BRAND, CORE_VALUES, AUDIENCES, type Audience } from "@/data/brand";
import {
  PRODUCTS,
  type Product,
  type ProductBlock,
} from "@/data/products";
import { MANAGED_SERVICES, SERVICES_INTRO, SLA } from "@/data/services";
import {
  TRAINING_TRACKS,
  TRAINING_INTRO,
  type TrainingTrack,
} from "@/data/training";

/* ===========================================================================
   نگاشت آیکون‌ها و لهجه‌های رنگی
   =========================================================================== */

const ACCENT_ICON: Record<Product["accent"], string> = {
  navy: "bg-navy/10 text-navy",
  isds: "bg-isds/10 text-isds",
  royal: "bg-royal/10 text-royal",
  green: "bg-signal-green/15 text-emerald-700",
  orange: "bg-signal-orange/15 text-orange-600",
};

/** آیکون‌های شش حوزه خدمات — به ترتیب MANAGED_SERVICES */
const SERVICE_ICONS: LucideIcon[] = [
  PenTool,
  Settings2,
  Server,
  Activity,
  TrendingUp,
  ShieldCheck,
];

const SERVICE_ACCENTS: Product["accent"][] = [
  "navy",
  "isds",
  "royal",
  "green",
  "orange",
  "navy",
];

/** آیکون‌های سه مسیر آموزشی */
const TRAINING_ICONS: Record<TrainingTrack["id"], LucideIcon> = {
  organizational: Building2,
  specialized: GraduationCap,
  webinars: Presentation,
};

const TRAINING_ACCENTS: Record<TrainingTrack["id"], Product["accent"]> = {
  organizational: "navy",
  specialized: "isds",
  webinars: "royal",
};

/** کارت‌های محصول — محصولات شاخص در ابتدای فهرست */
const PRODUCT_CARDS: Product[] = [...PRODUCTS].sort(
  (a, b) => Number(b.featured) - Number(a.featured)
);

/** بلوک «سه سطح بهره‌برداری» از داده سکوی یکپارچه هوش مصنوعی */
type LevelsBlock = Extract<ProductBlock, { kind: "levels" }>;
const LEVELS_BLOCK: LevelsBlock | undefined = PRODUCTS[0]?.blocks.find(
  (block): block is LevelsBlock => block.id === "levels"
);

/** آمار ویترینی — بر پایه داده واقعی سایت */
const HERO_STATS = [
  { value: PRODUCTS.length, label: "محصول هوشمند سازمانی", suffix: "" },
  { value: MANAGED_SERVICES.length, label: "خدمت مدیریت‌شده", suffix: "" },
  { value: TRAINING_TRACKS.length, label: "مسیر آموزشی", suffix: "" },
  { value: BRAND.why.fields.length, label: "حوزه تخصصی", suffix: "" },
] as const;

/* ===========================================================================
   کلاس‌های مشترک دکمه‌ها
   =========================================================================== */

const BTN_PRIMARY =
  "inline-flex h-12 min-w-44 items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-isds to-royal px-6 font-semibold text-white shadow-lg shadow-isds/40 transition-all hover:shadow-isds/60 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const BTN_GHOST_WHITE =
  "inline-flex h-12 min-w-44 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-6 font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/** لینک ادامه — هدف کلیک بیش از ۴۴ پیکسل */
function MoreLink({ to, children, tone = "light" }: { to: string; children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <Link
      to={to}
      className={cx(
        "group inline-flex h-12 items-center gap-2 rounded-xl px-2 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds",
        tone === "dark" ? "text-[#9db1ff] hover:text-white" : "text-isds hover:text-navy"
      )}
    >
      <span>{children}</span>
      <ArrowLeft
        className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-x-1.5"
        aria-hidden="true"
      />
    </Link>
  );
}

/* ===========================================================================
   ماک‌آپ داشبورد زنده — نمودارهای SVG داخلی با انیمیشن
   =========================================================================== */

const BARS = [42, 68, 55, 84, 62, 92, 74];

function DashboardMockup() {
  const reduce = useReducedMotion();
  return (
    <TiltCard max={6} className="w-full max-w-lg">
      <div className="glass-dark glow-under relative overflow-hidden rounded-3xl">
        {/* سربرگ پنجره */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-signal-orange/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal-green/80" />
          </div>
          <span className="type-caption font-latin text-white/60" dir="ltr">
            JANA — Live Analytics
          </span>
        </div>

        <div className="p-5">
          {/* چیپ‌های KPI */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "دقت مدل", value: "۹۴٪", tone: "text-signal-green" },
              { label: "پرس‌وجوی فعال", value: "۱٬۲۸۴", tone: "text-[#9db1ff]" },
              { label: "زمان پاسخ", value: "۰٫۲s", tone: "text-white" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-center"
              >
                <p className={cx("text-base font-extrabold", kpi.tone)}>{kpi.value}</p>
                <p className="type-caption mt-0.5 text-white/55">{kpi.label}</p>
              </div>
            ))}
          </div>

          {/* نمودار ستونی */}
          <div className="mt-4 rounded-xl border border-white/10 bg-navy-dark/60 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-white/75">روند تحلیل داده</p>
              <span className="type-caption inline-flex items-center gap-1 rounded-full bg-signal-green/15 px-2 py-0.5 text-signal-green" dir="ltr">
                +18%
              </span>
            </div>
            <div className="mt-3 flex h-24 items-end gap-2" aria-hidden="true">
              {BARS.map((h, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-isds/70 to-[#9db1ff] will-change-transform"
                  style={{ height: `${h}%`, transformOrigin: "bottom" }}
                  initial={reduce ? false : { scaleY: 0.15, opacity: 0.4 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{
                    delay: 1.2 + i * 0.12,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </div>
          </div>

          {/* نمودار خطی */}
          <div className="mt-3 rounded-xl border border-white/10 bg-navy-dark/60 p-4">
            <svg viewBox="0 0 320 64" className="h-16 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="mock-line" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#4263fc" />
                  <stop offset="1" stopColor="#18c38a" />
                </linearGradient>
              </defs>
              <motion.path
                d="M4,52 C40,48 60,30 90,34 C120,38 140,18 170,22 C200,26 220,12 250,16 C280,20 300,8 316,10"
                fill="none"
                stroke="url(#mock-line)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={reduce ? undefined : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.6, duration: 1.4, ease: "easeInOut" }}
              />
              <motion.circle
                cx="316"
                cy="10"
                r="4"
                fill="#18c38a"
                initial={reduce ? undefined : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 3, duration: 0.3 }}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* چیپ‌های شناور اطراف */}
      <motion.div
        className="absolute -top-4 start-2 z-10 rounded-xl border border-white/15 bg-navy px-3.5 py-2 text-xs font-bold text-white shadow-xl shadow-navy/40 backdrop-blur-md"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-signal-green" aria-hidden="true" />
          گفتگو با داده
        </span>
      </motion.div>
      <motion.div
        className="absolute -bottom-4 end-3 z-10 rounded-xl border border-white/15 bg-navy px-3.5 py-2 text-xs font-bold text-white shadow-xl shadow-navy/40 backdrop-blur-md"
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      >
        <span className="inline-flex items-center gap-1.5">
          <Activity className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
          هشدار هوشمند لحظه‌ای
        </span>
      </motion.div>
    </TiltCard>
  );
}

/* ===========================================================================
   ۱) هیرو سینمایی
   =========================================================================== */

function HomeHero() {
  return (
    <header className="relative overflow-hidden bg-navy-dark text-white">
      {/* پس‌زمینه چندلایه */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark via-navy/60 to-navy-dark" />
      <AuroraBackdrop intensity="strong" />
      <ParticleField tone="white" density={9} seed={11} />

      <Container className="relative pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pt-28">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          {/* ستون متن */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="type-caption font-latin inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-semibold uppercase tracking-[0.14em] text-[#9db1ff] backdrop-blur-sm"
            >
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-green opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-green" />
              </span>
              ISDS — Sharif Information Systems &amp; Data Science Center
            </motion.p>

            <TextReveal
              as="h1"
              delay={0.35}
              text={SITE.essence}
              highlight={["یکپارچه", "امن،"]}
              className="type-display mt-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="font-latin mt-4 text-lg font-semibold text-white/65 sm:text-xl"
              dir="ltr"
            >
              {SITE.essenceEn}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.05 }}
              className="type-lead mt-6 max-w-2xl text-white/80"
            >
              {BRAND.why.body}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Magnetic>
                <Link to="/products" className={BTN_PRIMARY}>
                  مشاهده محصولات
                  <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link to="/contact" className={BTN_GHOST_WHITE}>
                  <MessagesSquare className="h-4.5 w-4.5" aria-hidden="true" />
                  تماس با ما
                </Link>
              </Magnetic>
            </motion.div>

            {/* آمار ویترینی با شمارنده */}
            <motion.dl
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.4 }}
              className="mt-12 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 px-3 py-4 text-center backdrop-blur-sm transition-colors hover:border-isds/50"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl font-extrabold sm:text-3xl">
                    <Counter value={stat.value} suffix={stat.suffix} className="text-gradient-isds" />
                  </dd>
                  <dd className="type-caption mt-1.5 text-white/60">{stat.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* ستون ماک‌آپ داشبورد */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-lg lg:mx-0"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-8 -z-10 rounded-[3rem] bg-isds/20 blur-3xl motion-safe:animate-pulse-glow"
            />
            <div className="motion-safe:animate-float-slow">
              <DashboardMockup />
            </div>
          </motion.div>
        </div>

        {/* نوار متحرک حوزه‌های تخصصی */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.7 }}
          className="mt-16 sm:mt-20"
        >
          <Marquee duration={32} ariaLabel="حوزه‌های تخصصی مرکز" className="rounded-2xl border border-white/10 bg-white/[0.04] py-3.5">
            {[...BRAND.why.fields, ...PRODUCTS.map((p) => p.latinName)].map((field, i) => (
              <span
                key={`${field}-${i}`}
                className="mx-3 inline-flex items-center gap-2 whitespace-nowrap px-2 font-latin text-sm font-semibold text-white/70"
                dir={/^[A-Za-z\s-]+$/.test(field) ? "ltr" : undefined}
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-isds/80" />
                {field}
              </span>
            ))}
          </Marquee>
        </motion.div>
      </Container>

      {/* نشانگر اسکرول */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-white/50 md:flex"
        aria-hidden="true"
      >
        <span className="type-caption font-latin text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.div>
    </header>
  );
}

/* ===========================================================================
   ۲) ارزش پیشنهادی — تبدیل CAPEX به OPEX با جریان انیمیشنی
   =========================================================================== */

function ValuePropositionSection() {
  const vp = BRAND.valueProposition;
  return (
    <Section tone="white" ariaLabel="ارزش پیشنهادی">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines-navy" />
      <Container className="relative">
        <SectionHeading kicker="Value Proposition" title={vp.headline} />
        <Reveal>
          <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex-1 rounded-2xl border border-border bg-white p-6 text-slate shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-signal-orange/50 hover:shadow-lg hover:shadow-signal-orange/10">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-signal-orange/15 text-orange-600">
                  <Wallet className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <p className="text-lg font-bold sm:text-xl">{vp.capexTitle}</p>
              </div>
              <p className="type-caption mt-3 text-slate/70">مدل سنتی سرمایه‌گذاری</p>
            </div>

            {/* فلش تبدیل با جریان انیمیشنی */}
            <div className="flex items-center justify-center" aria-hidden="true">
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-isds/30 bg-isds/5 shadow-lg shadow-isds/20">
                <span className="absolute inset-0 rounded-full border border-dashed border-isds/40 motion-safe:animate-spin-slow" />
                <ArrowLeft className="h-7 w-7 shrink-0 rotate-90 text-isds sm:rotate-0" />
              </span>
            </div>

            <div className="flex-1 rounded-2xl border border-isds/40 bg-navy p-6 text-white shadow-xl shadow-navy/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-isds/40">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-signal-green/20 text-signal-green">
                  <Recycle className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <p className="text-lg font-bold sm:text-xl">{vp.opexTitle}</p>
              </div>
              <p className="type-caption mt-3 text-white/65">مدل ISDS — ریسک کمتر، چابکی بیشتر</p>
            </div>
          </div>
        </Reveal>
        <Reveal className="mt-8">
          <ul className="grid gap-4 sm:grid-cols-2">
            {vp.points.map((point) => (
              <CheckItem key={point}>{point}</CheckItem>
            ))}
          </ul>
        </Reveal>
        <Reveal className="mt-10 border-t border-border pt-8">
          <p className="type-lead max-w-3xl text-slate">{SERVICES_INTRO}</p>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ۳) سه سطح بهره‌برداری از سکو
   =========================================================================== */

function PlatformLevelsSection() {
  const levels = LEVELS_BLOCK?.items ?? [];
  return (
    <Section tone="paper" ariaLabel="سه سطح بهره‌برداری از سکو">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines-navy" />
      <Container className="relative">
        <SectionHeading
          kicker="AI Platform"
          title={LEVELS_BLOCK?.title ?? "سه سطح بهره‌برداری"}
          description={LEVELS_BLOCK?.lead}
        />
        {levels.length > 0 ? (
          <Reveal direction="none">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {levels.map((item, i) => (
                <StepCard
                  key={item.title}
                  index={i + 1}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </Reveal>
        ) : null}
        <Reveal className="mt-10">
          <MoreLink to="/products/ai-platform">مشاهده جزئیات سکو</MoreLink>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ۴) محصولات — کارت‌های نورافکن
   =========================================================================== */

function ProductsSection() {
  return (
    <Section tone="white" ariaLabel="محصولات">
      <Container>
        <SectionHeading number={3} kicker="Products" title="محصولات" />
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CARDS.map((product, i) => (
              <Reveal key={product.slug} className="h-full" delay={(i % 3) * 0.07}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ۵) خدمات هوش مصنوعی مدیریت‌شده — بخش تیره ویترینی
   =========================================================================== */

function ServicesSection() {
  return (
    <Section tone="navy-soft" ariaLabel="خدمات هوش مصنوعی مدیریت‌شده">
      <ParticleField tone="white" density={6} seed={29} />
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
      <Container className="relative">
        <SectionHeading
          kicker="AI Managed Services"
          title="خدمات هوش مصنوعی مدیریت‌شده"
          description={SLA.lead}
          tone="white"
        />
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MANAGED_SERVICES.map((service, i) => (
              <Reveal key={service.index} className="h-full" delay={(i % 3) * 0.07}>
                <FeatureCard
                  icon={SERVICE_ICONS[i] ?? Settings2}
                  title={service.title}
                  description={service.description}
                  accent={SERVICE_ACCENTS[i] ?? "navy"}
                  tone="dark"
                />
              </Reveal>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-10">
          <MoreLink to="/services" tone="dark">مشاهده همه خدمات</MoreLink>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ۶) آموزش
   =========================================================================== */

function TrainingSection() {
  return (
    <Section tone="white" ariaLabel="آموزش">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines-navy" />
      <Container className="relative">
        <SectionHeading
          kicker="Training"
          title="آموزش"
          description={TRAINING_INTRO}
        />
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TRAINING_TRACKS.map((track, i) => (
              <Reveal key={track.id} className="h-full" delay={i * 0.07}>
                <FeatureCard
                  icon={TRAINING_ICONS[track.id]}
                  title={track.title}
                  description={track.lead}
                  accent={TRAINING_ACCENTS[track.id]}
                />
              </Reveal>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-10">
          <MoreLink to="/training">مشاهده مسیرهای آموزشی</MoreLink>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ۷) ارزش‌های بنیادین — کارت‌های شیشه‌ای با حلقه درخشان
   =========================================================================== */

function CoreValuesSection() {
  return (
    <Section tone="navy-dark" ariaLabel="ارزش‌های بنیادین">
      <AuroraBackdrop intensity="soft" grid={false} />
      <Container className="relative">
        <SectionHeading tone="white" kicker="Core Values" title="ارزش‌های بنیادین" />
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, i) => (
              <Reveal key={value.index} className="h-full" delay={(i % 3) * 0.07}>
                <div className="glass-dark group relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/35 hover:shadow-2xl hover:shadow-isds/20">
                  {/* هاله گوشه */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-10 -top-10 h-28 w-28 rounded-full bg-isds/20 blur-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  />
                  <div className="flex items-center gap-3">
                    <NumberingRing number={value.index} size="sm" tone="isds" />
                    <h3 className="text-lg font-bold text-white">{value.title}</h3>
                  </div>
                  <p className="type-caption font-latin mt-3 text-white/50" dir="ltr">
                    {value.latin}
                  </p>
                  <p className="type-body mt-3 text-white/70">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-12">
          <figure className="max-w-3xl border-s-4 border-isds ps-4 sm:ps-6">
            <blockquote className="text-xl font-semibold leading-relaxed text-white/90 sm:text-2xl">
              {SITE.toneStatement}
            </blockquote>
          </figure>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ۸) مخاطبان کلیدی
   =========================================================================== */

function AudienceCard({ audience, index }: { audience: Audience; index: number }) {
  return (
    <Reveal className="h-full" delay={(index % 3) * 0.07}>
      <div className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-isds/45 hover:shadow-xl hover:shadow-navy/10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-navy">{audience.title}</h3>
          <span className="type-caption inline-flex items-center rounded-full bg-isds/10 px-2.5 py-1 font-semibold text-isds transition-colors group-hover:bg-isds group-hover:text-white">
            {audience.role}
          </span>
        </div>
        <p className="type-body text-slate">{audience.description}</p>
      </div>
    </Reveal>
  );
}

function AudiencesSection() {
  return (
    <Section tone="paper" ariaLabel="مخاطبان کلیدی برند">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines-navy" />
      <Container className="relative">
        <SectionHeading kicker="Key Audiences" title="مخاطبان کلیدی برند" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map((audience, i) => (
            <AudienceCard key={audience.title} audience={audience} index={i} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   صفحه خانه — ترکیب نهایی
   =========================================================================== */

export function HomePage() {
  usePageMeta(
    "مرکز سیستم‌های اطلاعات و علوم داده شریف — هوشمندسازی یکپارچه و امن",
    "زیرساخت یکپارچه هوش مصنوعی سازمانی، سرویس‌های هوش مصنوعی مدیریت‌شده با SLA شفاف و راه‌حل‌های هوش‌مند سازمانی؛ همسو با مرزهای علم و فناوری جهان."
  );

  return (
    <div className="bg-white">
      <HomeHero />
      <ValuePropositionSection />
      <PlatformLevelsSection />
      <ProductsSection />
      <ServicesSection />
      <TrainingSection />
      <CoreValuesSection />
      <AudiencesSection />
      <CtaBand />
    </div>
  );
}
