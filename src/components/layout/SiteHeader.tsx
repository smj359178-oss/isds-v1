"use client";

import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  ChevronDown,
  GraduationCap,
  Info,
  Layers,
  Menu,
  MessagesSquare,
  Network,
  Presentation,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { MAIN_NAV, type NavChild, type NavItem } from "@/data/nav";
import { LogoLink, LogoMark } from "@/components/brand/Logo";
import { Container } from "@/components/shared/Section";
import { cx } from "@/lib/persian";

/* ===========================================================================
   هدر سایت — ناوبری اصلی با شیشه مات، منوهای کشویی انیمیشنی (دسکتاپ)
   و منوی موبایل تمام‌صفحه با ورود پلکانی آیتم‌ها
   =========================================================================== */

function isActivePath(current: string, href: string): boolean {
  const base = href.split("?")[0];
  if (base === "/") return current === "/";
  return current === base || current.startsWith(`${base}/`);
}

/* آیکون هر زیرمنو بر اساس مسیر — برای پنل دسکتاپ و منوی موبایل */
const CHILD_ICONS: Record<string, LucideIcon> = {
  "/products/ai-platform": Layers,
  "/products/jana": BarChart3,
  "/products/nexus": Bot,
  "/products/axon": Network,
  "/products/ceo-assistant": Briefcase,
  "/training?track=organizational": Building2,
  "/training?track=specialized": GraduationCap,
  "/training?track=webinars": Presentation,
  "/about": Info,
  "/contact": MessagesSquare,
};

/** آیتم منو با زیرمجموعه (دسکتاپ) */
function DesktopDropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();

  const openNow = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 140);
  };

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  return (
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Link
        to={item.href}
        aria-haspopup="true"
        aria-expanded={open}
        className={cx(
          "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-isds",
          active || open ? "text-white" : "text-white/75 hover:text-white"
        )}
      >
        {item.label}
        <ChevronDown
          className={cx(
            "h-3.5 w-3.5 transition-transform duration-300",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </Link>
      <span
        aria-hidden="true"
        className={cx(
          "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-l from-isds to-signal-green transition-all duration-300",
          active || open ? "opacity-100" : "opacity-0"
        )}
      />

      {/* پنل منوی کشویی — شیشه‌ای با ورود نرم */}
      <AnimatePresence>
        {open ? (
          <div className="absolute start-0 top-full z-50 w-96 pt-3">
            <motion.div
              initial={
                reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-2xl border border-border bg-white/95 shadow-2xl shadow-navy/20 backdrop-blur-xl"
            >
              <Link
                to={item.href}
                className="flex items-center justify-between border-b border-mist bg-navy-50/60 px-5 py-3.5 text-sm font-bold text-navy transition-colors hover:bg-navy-50"
                onClick={() => setOpen(false)}
              >
                نمای کلی {item.label}
                <ArrowLeft className="h-4 w-4 text-isds" aria-hidden="true" />
              </Link>
              <ul className="max-h-[22rem] overflow-y-auto py-1.5">
                {item.children?.map((child, i) => {
                  const ChildIcon = CHILD_ICONS[child.href] ?? Layers;
                  return (
                    <motion.li
                      key={child.href}
                      initial={reduce ? false : { opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * i, duration: 0.25 }}
                    >
                      <Link
                        to={child.href}
                        className="group flex items-start gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-navy-50"
                        onClick={() => setOpen(false)}
                      >
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-isds/10 text-isds transition-colors group-hover:bg-isds group-hover:text-white">
                          <ChildIcon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-bold text-graphite transition-colors group-hover:text-navy">
                            {child.label}
                          </span>
                          {child.description ? (
                            <span className="mt-0.5 block text-xs leading-relaxed text-slate">
                              {child.description}
                            </span>
                          ) : null}
                        </span>
                        <ArrowLeft className="mt-2 h-4 w-4 shrink-0 text-isds opacity-0 transition-all duration-200 group-hover:-translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function SiteHeader() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* قفل اسکرول هنگام باز بودن منوی موبایل */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* بستن منو با ESC */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={cx(
        "sticky top-0 z-50 w-full transition-all duration-500",
        scrolled ? "pt-2" : "pt-0"
      )}
    >
      <div
        className={cx(
          "border-b transition-all duration-500",
          scrolled
            ? "border-white/10 bg-navy-dark/85 shadow-lg shadow-navy-dark/30 backdrop-blur-xl"
            : "border-transparent bg-navy-dark"
        )}
      >
        <Container
          className={cx(
            "flex items-center justify-between gap-4 transition-all duration-500",
            scrolled ? "h-16" : "h-20"
          )}
        >
          <LogoLink variant="white" size="md" showPersianName />

          {/* ناوبری دسکتاپ */}
          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-1 lg:flex">
            {MAIN_NAV.map((item) =>
              item.children ? (
                <DesktopDropdown
                  key={item.label}
                  item={item}
                  active={isActivePath(pathname, item.href)}
                />
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                  className={cx(
                    "relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-isds",
                    isActivePath(pathname, item.href)
                      ? "text-white"
                      : "text-white/75 hover:text-white"
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cx(
                      "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-l from-isds to-signal-green transition-all duration-300",
                      isActivePath(pathname, item.href) ? "opacity-100" : "opacity-0"
                    )}
                  />
                </Link>
              )
            )}
          </nav>

          {/* دکمه تماس + منوی موبایل */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="relative hidden h-11 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-l from-isds to-royal px-5 text-sm font-bold text-white shadow-lg shadow-isds/30 transition-all hover:shadow-isds/50 hover:brightness-110 md:inline-flex"
            >
              شروع همکاری
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-white transition-colors hover:bg-white/10 lg:hidden"
              aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? "x" : "menu"}
                  initial={reduce ? false : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={reduce ? undefined : { rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex"
                >
                  {mobileOpen ? (
                    <X className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </Container>
      </div>

      {/* منوی موبایل تمام‌صفحه با ورود پلکانی */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-hidden bg-navy-dark lg:hidden"
          >
            {/* پس‌زمینه تزئینی */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-isds/20 blur-[90px]" />
              <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-royal/20 blur-[90px]" />
              <div className="absolute inset-0 bg-grid-lines" />
            </div>

            <nav
              aria-label="ناوبری موبایل"
              className="relative flex-1 overflow-y-auto px-4 py-5"
            >
              <ul className="flex flex-col gap-2">
                {MAIN_NAV.map((item, idx) => (
                  <motion.li
                    key={item.label}
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.05 * idx + 0.08,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="glass-dark overflow-hidden rounded-2xl"
                  >
                    <Link
                      to={item.href}
                      onClick={closeMobile}
                      className={cx(
                        "flex items-center justify-between px-5 py-3.5 text-base font-bold transition-colors",
                        isActivePath(pathname, item.href)
                          ? "text-isds"
                          : "text-white"
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-isds/70"
                      />
                    </Link>
                    {item.children ? (
                      <ul className="border-t border-white/10 px-2 py-1.5">
                        {item.children.map((child: NavChild, ci: number) => {
                          const ChildIcon = CHILD_ICONS[child.href] ?? Layers;
                          return (
                            <motion.li
                              key={child.href}
                              initial={reduce ? false : { opacity: 0, x: 16 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                delay: 0.04 * ci + 0.12 * idx + 0.12,
                                duration: 0.3,
                              }}
                            >
                              <Link
                                to={child.href}
                                onClick={closeMobile}
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/75 transition-colors hover:bg-white/5 hover:text-white"
                              >
                                <ChildIcon
                                  className="h-4 w-4 shrink-0 text-isds"
                                  aria-hidden="true"
                                />
                                {child.label}
                              </Link>
                            </motion.li>
                          );
                        })}
                      </ul>
                    ) : null}
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
              >
                <Link
                  to="/contact"
                  onClick={closeMobile}
                  className="mt-6 flex h-12 items-center justify-center rounded-xl bg-gradient-to-l from-isds to-royal text-sm font-bold text-white shadow-lg shadow-isds/30"
                >
                  شروع همکاری
                </Link>
                {/* نشان کوچک پایین منو */}
                <div className="mt-8 flex justify-center opacity-40">
                  <LogoMark size={36} variant="white" />
                </div>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
