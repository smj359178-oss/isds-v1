'use client';

import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Building2,
  FlaskConical,
  GraduationCap,
  Presentation,
  Puzzle,
  Rocket,
} from "lucide-react";
import { cx } from "@/lib/persian";
import { Container, Section, SectionHeading } from "@/components/shared/Section";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { Reveal } from "@/components/shared/Reveal";
import { CheckItem, FeatureCard } from "@/components/shared/cards";
import { NumberingRing } from "@/components/brand/SectionNumber";
import { usePageMeta } from "@/components/router/usePageMeta";
import {
  TRAINING_CTA,
  TRAINING_INTRO,
  TRAINING_TRACKS,
  type TrainingTrack,
} from "@/data/training";

/* ===========================================================================
   صفحه آموزش — سه مسیر: سازمانی، تخصصی، وبینار و رویداد
   بخش‌ها: هیرو، انتخاب مسیر (تب با پارامتر ?track)، جزئیات مسیر فعال،
   رویکرد آموزشی و نوار دعوت به همکاری
   =========================================================================== */

/* آیکون هر مسیر آموزشی */
const TRACK_ICONS: Record<TrainingTrack["id"], LucideIcon> = {
  organizational: Building2,
  specialized: GraduationCap,
  webinars: Presentation,
};

/* سه کارت رویکرد آموزشی — متن‌ها عیناً طبق راهنمای محتوا */
const APPROACH_CARDS = [
  {
    icon: FlaskConical,
    title: "پروژه‌محور",
    description: "کار روی مسئله و داده واقعی به‌جای مثال‌های مصنوعی",
    accent: "isds",
  },
  {
    icon: Puzzle,
    title: "متناسب با سازمان",
    description: "محتوا بر اساس داده، فرایند و اهداف هر سازمان تنظیم می‌شود",
    accent: "royal",
  },
  {
    icon: Rocket,
    title: "تا سطح عملیاتی",
    description: "هدف، توانمندسازی واقعی تیم‌ها برای استفاده عملیاتی است",
    accent: "orange",
  },
] as const;

export function TrainingPage() {
  usePageMeta(
    "آموزش",
    "سه مسیر آموزش در ISDS: آموزش سازمانی، آموزش تخصصی و وبینار و رویداد؛ تبدیل دانش به توان عملیاتی."
  );

  /* مسیر فعال از پارامتر جست‌وجو خوانده می‌شود تا لینک مسیرها قابل اشتراک باشد */
  const [params, setParams] = useSearchParams();
  const activeParam = params.get("track");
  const active =
    TRAINING_TRACKS.find((track) => track.id === activeParam) ?? TRAINING_TRACKS[0];

  /* پرچم اسکرول: با تغییر مسیر، پس از اسکرول خودکار روتر به بخش جزئیات برمی‌گردیم */
  const isFirstRender = useRef(true);
  const shouldScroll = useRef(false);

  const selectTrack = (id: TrainingTrack["id"]) => {
    if (id === active.id) return;
    shouldScroll.current = true;
    setParams({ track: id }, { replace: false });
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!shouldScroll.current) return;
    shouldScroll.current = false;
    const timer = window.setTimeout(() => {
      document
        .getElementById("track-detail")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [activeParam]);

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "خانه", href: "/" },
          { label: "آموزش" },
        ]}
        kicker="Training"
        title="آموزش"
        lead={TRAINING_INTRO}
      />

      {/* انتخاب مسیر — سه کارت کلیک‌پذیر */}
      <Section tone="white" ariaLabel="انتخاب مسیر آموزشی">
        <Container>
          <SectionHeading kicker="Training Tracks" title="سه مسیر آموزش" />
          <div className="grid gap-6 md:grid-cols-3">
            {TRAINING_TRACKS.map((track) => {
              const Icon = TRACK_ICONS[track.id];
              const isActive = track.id === active.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="track-detail"
                  onClick={() => selectTrack(track.id)}
                  className={cx(
                    "spotlight-card spotlight-light group flex min-h-11 flex-col items-start gap-4 rounded-2xl p-6 text-start transition-all duration-300",
                    isActive ? "is-active" : ""
                  )}
                >
                  <span className="flex w-full items-center justify-between gap-3">
                    <span
                      className={cx(
                        "relative inline-flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
                        isActive ? "bg-isds/10 text-isds" : "bg-navy/10 text-navy"
                      )}
                    >
                      <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 rounded-xl bg-isds/30 opacity-100 blur-lg"
                        />
                      ) : null}
                    </span>
                    {isActive ? (
                      <motion.span
                        layoutId="track-active-badge"
                        className="type-caption rounded-full bg-gradient-to-l from-isds to-royal px-3 py-1 font-medium text-white shadow-lg shadow-isds/30"
                      >
                        در حال مشاهده
                      </motion.span>
                    ) : null}
                  </span>
                  <span className="text-lg font-bold text-navy">{track.title}</span>
                  <span className="type-body text-slate">{track.lead}</span>
                </button>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* جزئیات مسیر فعال — با هر تغییر مسیر باز انیمیت می‌شود */}
      <Section tone="paper" id="track-detail" ariaLabel="جزئیات مسیر آموزشی">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-lines-navy" />
        <Container className="relative">
          <Reveal key={active.id} className="flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <NumberingRing number={active.index} size="lg" tone="isds" />
              <h2 className="type-h2 text-navy">{active.title}</h2>
            </div>
            <p className="type-lead max-w-3xl text-slate">{active.lead}</p>
            <p className="type-body max-w-3xl text-graphite">{active.description}</p>
            <div className="grid gap-6 lg:grid-cols-2">
              {/* محورهای آموزشی */}
              <div className="rounded-2xl border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:border-isds/40 hover:shadow-lg hover:shadow-navy/10">
                <h3 className="text-lg font-bold text-navy">محورهای آموزشی</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {active.topics.map((topic) => (
                    <CheckItem key={topic.title}>{topic.title}</CheckItem>
                  ))}
                </ul>
              </div>
              {/* قالب‌های ارائه */}
              <div className="rounded-2xl border border-border p-6 shadow-sm transition-all duration-300 hover:border-isds/40 hover:shadow-lg hover:shadow-navy/10">
                <h3 className="text-lg font-bold text-navy">قالب‌های ارائه</h3>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {active.formats.map((format) => (
                    <li
                      key={format}
                      className="type-caption rounded-full border border-border bg-white px-4 py-2 text-graphite transition-colors hover:border-isds/40 hover:text-isds"
                    >
                      {format}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* رویکرد آموزشی ISDS */}
      <Section tone="white" ariaLabel="رویکرد آموزشی ISDS">
        <Container>
          <SectionHeading kicker="Training Approach" title="رویکرد آموزشی ISDS" />
          <div className="grid gap-6 md:grid-cols-3">
            {APPROACH_CARDS.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.05} className="h-full">
                <FeatureCard
                  icon={card.icon}
                  title={card.title}
                  description={card.description}
                  accent={card.accent}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand title={TRAINING_CTA.title} description={TRAINING_CTA.description} />
    </>
  );
}
