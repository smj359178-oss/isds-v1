"use client";

import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowLeft,
  Building2,
  Cpu,
  Eye,
  FlaskConical,
  LineChart,
  Network,
  Radio,
} from "lucide-react";
import { AUDIENCES, BRAND, BRAND_TRAITS, CORE_VALUES } from "@/data/brand";
import { SITE } from "@/data/site";
import { cx } from "@/lib/persian";
import { Container, Section, SectionHeading } from "@/components/shared/Section";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { Reveal } from "@/components/shared/Reveal";
import { CheckItem, Kicker, StepCard } from "@/components/shared/cards";
import { NumberingRing } from "@/components/brand/SectionNumber";
import { ParticleField } from "@/components/fx/ParticleField";
import { LogoMark } from "@/components/brand/Logo";
import { usePageMeta } from "@/components/router/usePageMeta";

/* ===========================================================================
   صفحه «درباره ما» — داستان، معماری، مأموریت و ارزش‌های برند ISDS
   =========================================================================== */

/** آیکون‌های حوزه‌های تخصصی — هم‌تراز با BRAND.why.fields */
const FIELD_ICONS: LucideIcon[] = [Cpu, Activity, LineChart, Radio];

/** خط اتصال عمودی میان کارت‌های معماری برند */
function BrandConnector() {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <span className="block h-6 w-px bg-navy-300" />
      <span className="my-1 block h-1.5 w-1.5 rounded-full bg-isds" />
      <span className="block h-6 w-px bg-navy-300" />
    </div>
  );
}

export function AboutPage() {
  usePageMeta(
    "درباره ما",
    "داستان، مأموریت، چشم‌انداز و ارزش‌های بنیادین مرکز سیستم‌های اطلاعات و علوم داده شریف (ISDS)."
  );

  return (
    <>
      {/* هیرو */}
      <PageHero
        breadcrumb={[
          { label: "خانه", href: "/" },
          { label: "درباره ما" },
        ]}
        kicker="About ISDS"
        title="درباره ما"
        lead={BRAND.essence}
        latinTitle={BRAND.essenceEn}
      />

      {/* ۱ — معماری برند (Endorsed Brand) */}
      <Section tone="white" id="brand-architecture" ariaLabel="معماری برند">
        <Container>
          <SectionHeading
            number={1}
            kicker="Brand Architecture"
            title="برندی تاییدشده از دانشگاه صنعتی شریف"
            description="لوگوی مرکز، هم هویت مستقل مرکز علوم داده را نشان می‌دهد و هم ارتباط آن با دانشگاه صنعتی شریف و پژوهشگاه علوم و فناوری همگرا را حفظ می‌کند."
          />
          <div className="mx-auto flex max-w-2xl flex-col">
            {/* برند مادر */}
            <Reveal>
              <div className="spotlight-card spotlight-light flex items-center gap-5 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/10 text-navy">
                  <Building2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="type-caption font-semibold text-slate">
                    {BRAND.architecture.parentNote}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-navy">
                    {BRAND.architecture.parent}
                  </h3>
                </div>
              </div>
            </Reveal>

            <BrandConnector />

            {/* پیوند سازمانی */}
            <Reveal>
              <div className="spotlight-card spotlight-light flex items-center gap-5 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
                  <FlaskConical className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="type-caption font-semibold text-slate">
                    {BRAND.architecture.midNote}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-navy">
                    {BRAND.architecture.mid}
                  </h3>
                </div>
              </div>
            </Reveal>

            <BrandConnector />

            {/* برند زیرمجموعه — ISDS */}
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-isds/40 bg-navy p-6 text-white shadow-xl shadow-navy/30 sm:p-8">
                {/* هاله نورانی پس نشان */}
                <span
                  aria-hidden="true"
                  className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-isds/40 blur-3xl motion-safe:animate-pulse-glow"
                />
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
                  <LogoMark size={56} variant="white" className="shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="type-caption font-semibold text-isds">
                      {BRAND.architecture.subNote}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {BRAND.architecture.sub}
                    </h3>
                  </div>
                  <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white sm:inline-flex">
                    <Network className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ۲ — چرا ISDS؟ */}
      <Section tone="paper" id="why-isds" ariaLabel="چرایی برند">
        <Container>
          <SectionHeading
            number={2}
            kicker="Why"
            title={BRAND.why.headline}
          />
          <div className="grid gap-6 lg:grid-cols-5 lg:items-start">
            <div className="space-y-8 lg:col-span-3">
              <Reveal>
                <p className="type-lead text-graphite">{BRAND.why.body}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <ul className="flex flex-wrap gap-3" aria-label="حوزه‌های تخصصی">
                  {BRAND.why.fields.map((field, i) => {
                    const Icon = FIELD_ICONS[i % FIELD_ICONS.length];
                    return (
                      <li
                        key={field}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-white px-4 text-sm font-medium text-navy"
                      >
                        <Icon className="h-4.5 w-4.5 text-isds" aria-hidden="true" />
                        {field}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="lg:col-span-2">
              <div className="rounded-xl border border-border border-r-4 border-r-isds bg-navy-50 p-6">
                <h3 className="text-sm font-bold text-navy">
                  جایگاه‌یابی برند{" "}
                  <span dir="ltr" className="font-latin font-semibold text-isds">
                    — Positioning
                  </span>
                </h3>
                <p className="type-body mt-4 text-graphite">{BRAND.positioning}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ۳ — چشم‌انداز و مأموریت */}
      <Section tone="white" id="mission-vision" ariaLabel="چشم‌انداز و مأموریت">
        <Container>
          <SectionHeading
            number={3}
            kicker="Mission & Vision"
            title="چشم‌انداز و مأموریت"
          />
          <Reveal>
            <div className="flex flex-col gap-5 rounded-2xl border border-border bg-navy-50 p-6 sm:flex-row sm:items-start sm:p-8">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy text-white">
                <Eye className="h-7 w-7" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="type-caption font-semibold uppercase tracking-[0.14em] text-isds">
                  <span dir="ltr" className="font-latin">Vision</span>
                </p>
                <p className="type-lead mt-3 text-graphite">{BRAND.vision}</p>
              </div>
            </div>
          </Reveal>
          <h3 className="mt-12 mb-6 text-base font-bold text-navy">
            محورهای مأموریت
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND.missionAxes.map((axis, i) => (
              <StepCard
                key={axis.title}
                index={i + 1}
                title={axis.title}
                description={axis.description}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* بند ویژه — جوهر برند */}
      <Section tone="navy-soft" id="brand-essence" ariaLabel="جوهر برند">
        <ParticleField tone="white" density={7} seed={47} />
        <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
        <Container className="relative">
          <Reveal className="flex flex-col items-center gap-6 py-8 text-center sm:py-12">
            <Kicker tone="white">Brand Essence</Kicker>
            <h2 className="type-h2 max-w-3xl text-glow">{BRAND.essence}</h2>
            <p
              dir="ltr"
              className="font-latin text-base font-semibold uppercase tracking-[0.14em] text-white/60"
            >
              {BRAND.essenceEn}
            </p>
            <span className="block h-px w-24 bg-gradient-to-l from-transparent via-isds to-transparent" aria-hidden="true" />
            <p className="type-lead max-w-2xl text-white/80">
              «{SITE.toneStatement}»
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* ۴ — ارزش‌های بنیادین */}
      <Section tone="white" id="core-values" ariaLabel="ارزش‌های بنیادین">
        <Container>
          <SectionHeading
            number={4}
            kicker="Core Values"
            title="پنج ارزش بنیادین"
            description="پنج ارزش بنیادین که هر تصمیم و هر خروجی ISDS بر آنها استوار است."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {CORE_VALUES.map((value, i) => (
              <Reveal key={value.index} className="h-full" delay={i * 0.06}>
                <div className="spotlight-card spotlight-light group flex h-full flex-col gap-3 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5">
                  <NumberingRing number={value.index} />
                  <h3 className="text-lg font-bold text-navy">{value.title}</h3>
                  <p
                    dir="ltr"
                    className="font-latin text-xs font-semibold uppercase tracking-[0.12em] text-slate"
                  >
                    {value.latin}
                  </p>
                  <p className="type-body text-slate">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ۵ — ارزش پیشنهادی */}
      <Section tone="paper" id="value-proposition" ariaLabel="ارزش پیشنهادی">
        <Container>
          <SectionHeading
            number={5}
            kicker="Value Proposition"
            title="ارزش پیشنهادی ISDS"
          />
          <div className="grid gap-6 lg:grid-cols-5 lg:items-stretch">
            <Reveal className="lg:col-span-3">
              <div className="h-full rounded-2xl border border-border bg-white p-6">
                <h3 className="text-base font-bold text-navy">مزیت‌های کلیدی</h3>
                <ul className="mt-5 space-y-4">
                  {BRAND.valueProposition.points.map((point) => (
                    <CheckItem key={point}>{point}</CheckItem>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-2">
              <div className="flex h-full flex-col justify-center gap-4">
                <div className="rounded-2xl border border-border bg-navy-100/70 p-6 text-center">
                  <p className="font-bold text-slate">
                    {BRAND.valueProposition.capexTitle}
                  </p>
                  <p className="type-caption mt-2 text-slate/80">مدل سنتی</p>
                </div>
                <div className="flex justify-center" aria-hidden="true">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-isds/10 text-isds">
                    <ArrowLeft className="h-5 w-5" />
                  </span>
                </div>
                <div className="rounded-2xl bg-navy p-6 text-center shadow-lg shadow-navy/25">
                  <p className="font-bold text-white">
                    {BRAND.valueProposition.opexTitle}
                  </p>
                  <p className="type-caption mt-2 text-white/70">مدل ISDS</p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ۶ — شخصیت برند */}
      <Section tone="white" id="brand-personality" ariaLabel="شخصیت برند">
        <Container>
          <SectionHeading
            number={6}
            kicker="Brand Personality"
            title="اگر ISDS یک انسان بود…"
            description={BRAND.personalityNote}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BRAND_TRAITS.map((trait, i) => (
              <Reveal key={trait.index} className="h-full" delay={i * 0.05}>
                <div
                  className={cx(
                    "spotlight-card spotlight-light group flex h-full items-center gap-4 rounded-2xl p-6",
                    "transition-all duration-300 hover:-translate-y-1.5"
                  )}
                >
                  <NumberingRing number={trait.index} size="sm" tone="isds" />
                  <div className="min-w-0">
                    <h3 className="font-bold text-navy">{trait.title}</h3>
                    <p
                      dir="ltr"
                      className="font-latin mt-1 text-xs text-slate"
                    >
                      {trait.latin}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ۷ — مخاطبان کلیدی */}
      <Section tone="mist" id="key-audiences" ariaLabel="مخاطبان کلیدی برند">
        <Container>
          <SectionHeading
            number={7}
            kicker="Key Audiences"
            title="مخاطبان کلیدی برند"
            description="برای هر مخاطب، نقش و ارزش مشخصی در نظر گرفته شده است."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCES.map((audience, i) => (
              <Reveal key={audience.latin} className="h-full" delay={i * 0.06}>
                <div className="spotlight-card spotlight-light group flex h-full flex-col gap-3 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5">
                  <span className="inline-flex self-start rounded-full bg-isds/10 px-3 py-1 text-xs font-semibold text-isds transition-colors group-hover:bg-isds group-hover:text-white">
                    {audience.role}
                  </span>
                  <h3 className="text-lg font-bold text-navy">{audience.title}</h3>
                  <p
                    dir="ltr"
                    className="font-latin text-xs text-slate"
                  >
                    {audience.latin}
                  </p>
                  <p className="type-body text-slate">{audience.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* دعوت به همکاری */}
      <CtaBand />
    </>
  );
}
