"use client";

import { HashRouter } from "react-router-dom";
import { AppRouter } from "@/components/router/AppRouter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { ScrollProgress } from "@/components/fx/ScrollProgress";
import { BackToTop } from "@/components/fx/BackToTop";

/* ===========================================================================
   بدنه برنامه — روتر Hash + کروم سایت:
   هدر چسبنده، فوتر چسبیده به پایین، نوار پایین موبایل،
   نوار پیشرفت اسکرول و دکمه بازگشت به بالا.
   فقط در مرورگر اجرا می‌شود (بارگذاری پویا با ssr:false در page.tsx)
   =========================================================================== */

export default function SiteApp() {
  return (
    <>
      <ScrollProgress />
      <HashRouter>
        <div className="flex min-h-screen flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
          >
            رفتن به محتوای اصلی
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            <AppRouter />
          </main>
          <SiteFooter />
          {/* فضای نوار پایین موبایل تا فوتر زیر آن نرود */}
          <div aria-hidden="true" className="h-[3.5rem] bg-navy-dark lg:hidden" />
          <MobileTabBar />
        </div>
      </HashRouter>
      <BackToTop />
    </>
  );
}
