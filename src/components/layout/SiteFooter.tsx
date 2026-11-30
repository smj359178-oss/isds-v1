"use client";

import { Link } from "react-router-dom";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { LogoLink, LogoMark } from "@/components/brand/Logo";
import { DataNetwork } from "@/components/brand/Supergraphic";
import { Container } from "@/components/shared/Section";
import { MAIN_NAV } from "@/data/nav";
import { SITE } from "@/data/site";
import { PRODUCTS } from "@/data/products";
import { toFa } from "@/lib/persian";

/* ===========================================================================
   فوتر سایت — چسبیده به پایین صفحه (mt-auto در چیدمان اصلی)
   با خط گرادیانی درخشان در لبه بالا و زمینه شبکه داده برند
   =========================================================================== */

export function SiteFooter() {
  const year = toFa("1404");
  return (
    <footer
      className="top-gradient-line relative mt-auto overflow-hidden bg-navy-dark text-white"
      role="contentinfo"
    >
      <DataNetwork opacity={0.07} seed={41} />
      {/* هاله‌های نورانی نرم در گوشه‌ها */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-32 right-[10%] h-72 w-72 rounded-full bg-royal/25 blur-[110px]" />
        <div className="absolute -top-24 left-[5%] h-64 w-64 rounded-full bg-isds/20 blur-[100px]" />
      </div>

      <Container className="relative py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* برند */}
          <div className="lg:col-span-4">
            <LogoLink variant="white" size="md" />
            <p className="type-body mt-5 max-w-sm text-white/70">
              {SITE.essence}
            </p>
            <p className="type-caption font-latin mt-2 text-white/50" dir="ltr">
              {SITE.essenceEn}
            </p>
            <a
              href={SITE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white/80 transition-all hover:border-isds hover:bg-isds hover:text-white"
              aria-label="صفحه لینکدین ISDS"
            >
              <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
          </div>

          {/* دسترسی سریع */}
          <nav aria-label="دسترسی سریع" className="lg:col-span-2">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-isds" aria-hidden="true" />
              دسترسی سریع
            </h3>
            <ul className="flex flex-col gap-2.5">
              {MAIN_NAV.filter((n) => !n.children).map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-isds transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/about" className="text-sm text-white/70 transition-colors hover:text-white">
                  درباره ما
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-white/70 transition-colors hover:text-white">
                  تماس با ما
                </Link>
              </li>
            </ul>
          </nav>

          {/* محصولات */}
          <nav aria-label="محصولات" className="lg:col-span-3">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-isds" aria-hidden="true" />
              محصولات
            </h3>
            <ul className="flex flex-col gap-2.5">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/products/${p.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-isds transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* تماس */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-isds" aria-hidden="true" />
              تماس با ما
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-isds" aria-hidden="true" />
                <span className="leading-relaxed">{SITE.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-isds" aria-hidden="true" />
                <a href={`mailto:${SITE.contact.email}`} dir="ltr" className="font-latin transition-colors hover:text-white">
                  {SITE.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-isds" aria-hidden="true" />
                <a href={`tel:${SITE.contact.phone}`} dir="ltr" className="font-latin transition-colors hover:text-white">
                  {toFa(SITE.contact.phone)}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="type-caption flex items-center gap-2 text-white/60">
            <span aria-hidden="true"><LogoMark size={18} variant="white" className="opacity-70" /></span>
            © {year} مرکز سیستم‌های اطلاعات و علوم داده شریف — ISDS. تمام حقوق محفوظ است.
          </p>
          <p className="type-caption text-white/50" dir="ltr">
            products.{SITE.productsDomain}
          </p>
        </div>
      </Container>
    </footer>
  );
}
