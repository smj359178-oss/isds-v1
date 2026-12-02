'use client';

/* ===========================================================================
   صفحه خانه ISDS — HomePage (نسخه سازمانی)
   ساختار: هیرو روشن و سریع (شبکه خطوط + پنل سکو با شبکه داده برند +
   آمار شمارنده + نوار متحرک)، تبدیل CAPEX→OPEX، سه سطح بهره‌برداری،
   محصولات، خدمات تیره، آموزش، ارزش‌های بنیادین، مخاطبان و نوار دعوت
   =========================================================================== */

import { Link } from "react-router-dom";
import type { ReactNode } from "react";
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
  TrendingUp,
  Wallet,
} from "lucide-react";

import { cx } from "@/lib/persian";
import { Container, Section, SectionHeading } from "@/components/shared/Section";
import { FeatureCard, StepCard, CheckItem, Kicker } from "@/components/shared/cards";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { NumberingRing } from "@/components/brand/SectionNumber";
import { ProductCard } from "@/components/sections/products/ProductCard";
import { Magnetic, SpotlightCard } from "@/components/fx/SpotlightCard";
import { Marquee } from "@/components/fx/Marquee";
import { Counter } from "@/components/fx/Counter";
import { TextReveal } from "@/components/fx/TextReveal";
import { DataNetwork } from "@/components/brand/Supergraphic";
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

/** سه محصول شاخص برای پنل هیرو */
const HERO_TRIO = PRODUCT_CARDS.filter((product) => product.featured).slice(0, 3);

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

/** لید هیرو — معرفی کوتاه و مستند */
const HERO_LEAD =
  "زیرساخت یکپارچه هوش مصنوعی، خدمات مدیریت‌شده با SLA شفاف و راه‌حل‌های هوش‌مند سازمانی؛ بر پایه دانش عمیق و به‌روز دانشگاه صنعتی شریف.";

/* ===========================================================================
   کلاس‌های مشترک دکمه‌ها
   =========================================================================== */

const BTN_PRIMARY =
  "inline-flex h-11 min-w-44 items-center justify-center gap-2 rounded-xl bg-navy px-6 font-bold text-white transition-colors hover:bg-royal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds";

const BTN_SECONDARY =
  "inline-flex h-11 min-w-44 items-center justify-center gap-2 rounded-xl border border-navy-100 px-6 font-semibold text-navy transition-colors hover:border-isds hover:text-isds focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds";

/** لینک ادامه — هدف کلیک بیش از ۴۴ پیکسل */
function MoreLink({ to, children, tone = "light" }: { to: string; children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <Link
      to={to}
      className={cx(
        "group inline-flex h-11 items-center gap-2 rounded-xl px-2 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds",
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
   پنل هیرو — سکو و محصولات شاخص با شبکه داده برند
   =========================================================================== */

function HeroPanel() {
  return (
    <div className="relative">
      <div className="surface-card shadow-enterprise-lg relative overflow-hidden p-6 sm:p-7">
        {/* شبکه داده برند — عنصر گرافیکی رسمی با شفافیت پایین */}
        <DataNetwork tone="navy" opacity={0.12} nodes={22} seed={11} />

        <div className="relative">
          {/* سربرگ پنل */}
          <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signal-green" />
              <p className="text-sm font-bold text-navy">سکو و محصولات شاخص</p>
            </div>
            <span className="type-caption font-latin text-slate" dir="ltr">
              ISDS Platform
            </span>
          </div>

          {/* سه محصول شاخص */}
          <ul>
            {HERO_TRIO.map((product, i) => (
              <li
                key={product.slug}
                className={cx("flex items-center gap-3 py-3.5", i > 0 && "border-t border-border")}
              >
                <NumberingRing number={i + 1} size="sm" tone="navy" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-navy">{product.name}</span>
                  <span className="type-caption font-latin text-slate" dir="ltr">
                    {product.latinName}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {/* ادامه فهرست محصولات */}
          <div className="border-t border-border pt-4">
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-isds transition-colors hover:text-navy"
            >
              مشاهده همه محصولات
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* دو نشان اطلاعاتی اطراف پنل */}
      <div className="absolute -top-4 start-6 z-10 inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3.5 py-2 text-xs font-bold text-navy shadow-enterprise">
        <MessagesSquare className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
        گفت‌وگو با داده
      </div>
      <div className="absolute -bottom-4 end-6 z-10 inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3.5 py-2 text-xs font-bold text-navy shadow-enterprise">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal-green" />
        پایش و هشدار لحظه‌ای
      </div>
    </div>
  );
}

/* ===========================================================================
   ۱) هیرو — روشن، حرفه‌ای و سریع
   =========================================================================== */

function HomeHero() {
  return (
    <header className="relative overflow-hidden bg-white">
      {/* عمق نرم و شبکه خطوط راهنما */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(66,99,252,0.14),transparent_70%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines-navy" />

      <Container className="relative pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          {/* ستون متن */}
          <div>
            <Reveal direction="up" offset={20}>
              <Kicker>ISDS — Sharif Information Systems &amp; Data Science Center</Kicker>
            </Reveal>

            <TextReveal
              as="h1"
              delay={0.2}
              text={SITE.essence}
              highlight={["یکپارچه", "امن،"]}
              highlightClassName="text-isds"
              className="type-display mt-6 max-w-2xl text-navy"
            />

            <Reveal direction="up" offset={16} delay={0.15}>
              <p className="font-latin mt-4 text-sm font-semibold text-navy-300" dir="ltr">
                {SITE.essenceEn}
              </p>
              <p className="type-lead mt-5 max-w-2xl text-slate">{HERO_LEAD}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Magnetic>
                  <Link to="/products" className={BTN_PRIMARY}>
                    مشاهده محصولات
                    <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link to="/contact" className={BTN_SECONDARY}>
                    <MessagesSquare className="h-4.5 w-4.5" aria-hidden="true" />
                    تماس با ما
                  </Link>
                </Magnetic>
              </div>
            </Reveal>

            {/* آمار ویترینی با شمارنده */}
            <Reveal direction="up" offset={16} delay={0.25}>
              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6 sm:grid-cols-4">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="type-h3 text-navy">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </dd>
                    <dd className="type-caption mt-1 text-slate">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* ستون پنل سکو */}
          <Reveal
            direction="up"
            offset={24}
            delay={0.2}
            className="relative mx-auto w-full max-w-lg lg:mx-0"
          >
            <HeroPanel />
          </Reveal>
        </div>

        {/* نوار متحرک حوزه‌های تخصصی */}
        <Reveal className="mt-14 sm:mt-16">
          <Marquee
            duration={32}
            ariaLabel="حوزه‌های تخصصی مرکز"
            className="rounded-2xl border border-border bg-paper py-3.5 [--marquee-fade:#f6f7fa]"
          >
            {[...BRAND.why.fields, ...PRODUCTS.map((p) => p.latinName)].map((field, i) => (
              <span
                key={`${field}-${i}`}
                className="mx-3 inline-flex items-center gap-2 whitespace-nowrap px-2 text-sm font-semibold text-slate"
                dir={/^[A-Za-z\s-]+$/.test(field) ? "ltr" : undefined}
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-isds" />
                {field}
              </span>
            ))}
          </Marquee>
        </Reveal>
      </Container>

      {/* نشانگر اسکرول */}
      <div
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-navy-300 md:flex"
        aria-hidden="true"
      >
        <span className="type-caption font-latin uppercase tracking-[0.2em]">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-float-soft" />
      </div>
    </header>
  );
}

/* ===========================================================================
   ۲) ارزش پیشنهادی — تبدیل CAPEX به OPEX
   =========================================================================== */

function ValuePropositionSection() {
  const vp = BRAND.valueProposition;
  return (
    <Section tone="white" ariaLabel="ارزش پیشنهادی">
      <Container>
        <SectionHeading kicker="Value Proposition" title="از هزینه سرمایه‌ای به هزینه عملیاتی" />
        <Reveal>
          <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="surface-card flex-1 p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-signal-orange/15 text-orange-600">
                  <Wallet className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <p className="type-h3 text-navy">{vp.capexTitle}</p>
              </div>
              <p className="type-caption mt-3 text-slate">مدل سنتی سرمایه‌گذاری</p>
            </div>

            {/* فلش تبدیل */}
            <div className="flex items-center justify-center" aria-hidden="true">
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-isds/30 bg-isds/5">
                <span className="absolute inset-1 rounded-full border border-dashed border-isds/40" />
                <ArrowLeft className="h-6 w-6 shrink-0 rotate-90 text-isds sm:rotate-0" />
              </span>
            </div>

            <div className="flex-1 rounded-2xl border border-navy bg-navy p-6 text-white transition-shadow duration-300 hover:shadow-enterprise-lg">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-signal-green/15 text-signal-green">
                  <Recycle className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <p className="type-h3 text-white">{vp.opexTitle}</p>
              </div>
              <p className="type-caption mt-3 text-white/70">مدل ISDS — ریسک کمتر، چابکی بیشتر</p>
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
      <Container>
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
   ۴) محصولات — کارت‌های استاندارد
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
   ۵) خدمات هوش مصنوعی مدیریت‌شده — باند تیره
   =========================================================================== */

function ServicesSection() {
  return (
    <Section tone="navy-dark" ariaLabel="خدمات هوش مصنوعی مدیریت‌شده">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(66,99,252,0.14),transparent_70%)]"
      />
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
      <Container>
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
   ۷) ارزش‌های بنیادین — کارت‌های تیره استاندارد
   =========================================================================== */

function CoreValuesSection() {
  return (
    <Section tone="navy-dark" ariaLabel="ارزش‌های بنیادین">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
      <Container className="relative">
        <SectionHeading tone="white" kicker="Core Values" title="ارزش‌های بنیادین" />
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, i) => (
              <Reveal key={value.index} className="h-full" delay={(i % 3) * 0.07}>
                <SpotlightCard tone="dark" className="gap-3 p-6">
                  <div className="flex items-center gap-3">
                    <NumberingRing number={value.index} size="sm" tone="isds" />
                    <h3 className="type-h3 text-white">{value.title}</h3>
                  </div>
                  <p className="type-caption font-latin text-white/50" dir="ltr">
                    {value.latin}
                  </p>
                  <p className="type-body text-white/70">{value.description}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-12">
          <figure className="max-w-3xl border-s-2 border-isds ps-5">
            <blockquote className="text-lg font-semibold leading-relaxed text-white/90">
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
      <div className="surface-card group flex h-full flex-col gap-3 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-navy">{audience.title}</h3>
          <span className="type-caption inline-flex items-center rounded-full border border-isds/20 bg-isds/10 px-2.5 py-1 font-semibold text-isds">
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
      <Container>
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
