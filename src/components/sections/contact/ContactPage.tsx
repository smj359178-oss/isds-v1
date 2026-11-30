"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Clock, ExternalLink, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site";
import { toFa } from "@/lib/persian";
import { Container, Section } from "@/components/shared/Section";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { Reveal } from "@/components/shared/Reveal";
import { ContactForm } from "./ContactForm";
import { usePageMeta } from "@/components/router/usePageMeta";

/* ===========================================================================
   صفحه «تماس با ما» — اطلاعات تماس + فرم ارسال پیام
   =========================================================================== */

/** کارت اطلاعات تماس — آیکون + برچسب + مقدار (متن یا لینک) با جلوه نورافکن */
function ContactInfoCard({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="spotlight-card spotlight-light group flex items-start gap-4 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy/10 text-navy transition-colors group-hover:bg-isds group-hover:text-white">
        <Icon className="h-5.5 w-5.5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="type-caption font-semibold text-slate">{label}</p>
        <div className="mt-1.5">{children}</div>
      </div>
    </div>
  );
}

/** کلاس مشترک لینک‌های تماس — هدف کلیک ≥۴۴px */
const CONTACT_LINK =
  "inline-flex min-h-11 items-center gap-1.5 font-medium text-navy transition-colors hover:text-isds";

export function ContactPage() {
  usePageMeta(
    "تماس با ما",
    "ارتباط با مرکز سیستم‌های اطلاعات و علوم داده شریف (ISDS)؛ فرم تماس، ایمیل و نشانی."
  );

  return (
    <>
      {/* هیرو */}
      <PageHero
        breadcrumb={[
          { label: "خانه", href: "/" },
          { label: "تماس با ما" },
        ]}
        kicker="Contact"
        title="تماس با ما"
        lead="برای بررسی قابلیت‌ها، دریافت مشاوره تخصصی یا بررسی سناریوی سازمانی خود، از راه‌های زیر با تیم ISDS در ارتباط باشید."
      />

      {/* بخش اصلی — دو ستونه */}
      <Section tone="white" id="contact-main" ariaLabel="اطلاعات تماس و فرم پیام">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-lines-navy" />
        <Container className="relative">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* ستون اطلاعات تماس — در موبایل نخست، در دسکتاپ ستون راست */}
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col gap-6">
                <ContactInfoCard icon={MapPin} label="نشانی">
                  <p className="type-body font-medium leading-8 text-graphite">
                    {SITE.contact.address}
                  </p>
                </ContactInfoCard>

                <ContactInfoCard icon={Mail} label="ایمیل">
                  <a
                    href={`mailto:${SITE.contact.email}`}
                    dir="ltr"
                    className={`${CONTACT_LINK} break-all font-latin`}
                  >
                    {SITE.contact.email}
                  </a>
                </ContactInfoCard>

                <ContactInfoCard icon={Phone} label="تلفن">
                  <a
                    href={`tel:${SITE.contact.phone}`}
                    dir="ltr"
                    className={`${CONTACT_LINK} font-latin`}
                  >
                    <span className="break-all">{toFa(SITE.contact.phone)}</span>
                  </a>
                </ContactInfoCard>

                <ContactInfoCard icon={Globe2} label="محصولات و ره‌حل‌ها">
                  <a
                    href={SITE.contact.productsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className={`${CONTACT_LINK} break-all font-latin`}
                  >
                    {SITE.contact.productsUrl}
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </ContactInfoCard>

                {/* ساعات پاسخ‌گویی */}
                <div className="mt-auto flex items-start gap-4 rounded-2xl border border-border bg-navy-50 p-6">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-navy shadow-sm">
                    <Clock className="h-5.5 w-5.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="type-caption font-semibold text-slate">
                      ساعات پاسخ‌گویی
                    </p>
                    <p className="mt-1.5 font-medium leading-8 text-graphite">
                      شنبه تا چهارشنبه، در ساعات اداری
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* ستون فرم پیام — کارت با حاشیه گرادیانی برند */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="relative h-full overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-isds via-royal to-signal-green"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-isds/10 blur-3xl"
                />
                <div className="relative">
                  <h2 className="type-h3 text-navy">ارسال پیام</h2>
                  <p className="type-body mt-2 text-slate">
                    فرم زیر را تکمیل کنید؛ تیم ISDS پیام شما را بررسی و در اسرع وقت
                    پاسخ‌گو خواهد بود.
                  </p>
                  <div className="mt-8">
                    <ContactForm />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* دعوت به مشاهده محصولات و درباره ما */}
      <CtaBand
        primaryLabel="مشاهده محصولات"
        primaryHref="/products"
        secondaryLabel="درباره ما"
        secondaryHref="/about"
      />
    </>
  );
}
