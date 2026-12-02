"use client";

import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ChevronDown, Menu, X } from "lucide-react";
import { MAIN_NAV, type NavChild, type NavItem } from "@/data/nav";
import { LogoLink } from "@/components/brand/Logo";
import { Container } from "@/components/shared/Section";
import { cx } from "@/lib/persian";

/* ===========================================================================
   هدر سایت — سفید حرفه‌ای (سبک سازمانی)
   ناوبری اصلی با سایه ظریف هنگام اسکرول، منوهای کشویی (دسکتاپ) و
   منوی موبایل تمام‌صفحه؛ نوار پایین موبایل در MobileTabBar جداگانه است
   =========================================================================== */

function isActivePath(current: string, href: string): boolean {
  const base = href.split("?")[0];
  if (base === "/") return current === "/";
  return current === base || current.startsWith(`${base}/`);
}

/** آیتم منو با زیرمجموعه (دسکتاپ) */
function DesktopDropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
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
          active || open ? "text-navy" : "text-slate hover:text-navy"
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
          "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-isds transition-opacity duration-300",
          active || open ? "opacity-100" : "opacity-0"
        )}
      />

      {/* پنل منوی کشویی — سفید تمیز با سایه سازمانی */}
      <AnimatePresence>
        {open ? (
          <div className="absolute start-0 top-full z-50 w-96 pt-2">
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-2xl border border-border bg-white shadow-enterprise-lg"
            >
              <Link
                to={item.href}
                className="flex items-center justify-between border-b border-mist bg-navy-50/60 px-5 py-3 text-sm font-bold text-navy transition-colors hover:bg-navy-50"
                onClick={() => setOpen(false)}
              >
                نمای کلی {item.label}
                <ArrowLeft className="h-4 w-4 text-isds" aria-hidden="true" />
              </Link>
              <ul className="max-h-[22rem] overflow-y-auto py-1.5">
                {item.children?.map((child) => (
                  <li key={child.href}>
                    <Link
                      to={child.href}
                      className="group flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-navy-50"
                      onClick={() => setOpen(false)}
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-bold text-graphite transition-colors group-hover:text-navy">
                          {child.label}
                        </span>
                        {child.description ? (
                          <span className="mt-0.5 block text-xs leading-relaxed text-slate">
                            {child.description}
                          </span>
                        ) : null}
                      </span>
                      <ArrowLeft
                        className="mt-1.5 h-4 w-4 shrink-0 text-isds opacity-0 transition-all duration-200 group-hover:-translate-x-0.5 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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
        "sticky top-0 z-50 w-full border-b bg-white transition-shadow duration-300",
        scrolled
          ? "border-border shadow-[0_4px_20px_-12px_rgba(16,45,109,0.25)]"
          : "border-transparent"
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <LogoLink variant="color" size="md" />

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
                    ? "text-navy"
                    : "text-slate hover:text-navy"
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cx(
                    "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-isds transition-opacity duration-300",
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
            className="hidden h-10 items-center justify-center rounded-xl bg-navy px-5 text-sm font-bold text-white transition-colors hover:bg-royal focus-visible:outline focus-visible:outline-2 focus-visible:outline-isds md:inline-flex"
          >
            شروع همکاری
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border text-navy transition-colors hover:bg-navy-50 lg:hidden"
            aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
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

      {/* منوی موبایل تمام‌صفحه */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-hidden bg-white lg:hidden"
          >
            <nav
              aria-label="ناوبری موبایل"
              className="relative flex-1 overflow-y-auto px-4 py-5"
            >
              <ul className="flex flex-col gap-2">
                {MAIN_NAV.map((item) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden rounded-2xl border border-border"
                  >
                    <Link
                      to={item.href}
                      onClick={closeMobile}
                      className={cx(
                        "flex items-center justify-between px-5 py-3.5 text-base font-bold transition-colors",
                        isActivePath(pathname, item.href)
                          ? "text-isds"
                          : "text-navy"
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cx(
                          "h-1.5 w-1.5 rounded-full",
                          isActivePath(pathname, item.href)
                            ? "bg-isds"
                            : "bg-navy-300/60"
                        )}
                      />
                    </Link>
                    {item.children ? (
                      <ul className="border-t border-mist bg-paper px-2 py-1.5">
                        {item.children.map((child: NavChild) => (
                          <li key={child.href}>
                            <Link
                              to={child.href}
                              onClick={closeMobile}
                              className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate transition-colors hover:bg-white hover:text-navy"
                            >
                              {child.label}
                              <ArrowLeft
                                className="h-3.5 w-3.5 text-navy-300"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </motion.li>
                ))}
              </ul>
              <Link
                to="/contact"
                onClick={closeMobile}
                className="mt-6 flex h-12 items-center justify-center rounded-xl bg-navy text-sm font-bold text-white transition-colors hover:bg-royal"
              >
                شروع همکاری
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
