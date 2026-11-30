"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/persian";

/* ===========================================================================
   پس‌زمینه هاله‌ای — Aurora Backdrop
   ترکیب سه لایه انیمیشنی بر پایه رنگ‌های برند (بدون هیچ تصویر خارجی):
   ۱. لکه‌های نورانی شناور (aurora blobs) با blur بالا
   ۲. شبکه خطوط راهنما (grid) با ماسک محو شعاعی
   ۳. نویز ظریف (SVG feTurbulence داخلی به‌صورت data-URI)
   =========================================================================== */

/** نویز ظریف — data-URI داخلی، بدون درخواست شبکه */
const NOISE_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

interface AuroraBackdropProps {
  className?: string;
  /** شدت هاله‌ها */
  intensity?: "soft" | "strong";
  /** نمایش شبکه خطوط */
  grid?: boolean;
  /** نمایش نویز */
  noise?: boolean;
  children?: ReactNode;
}

export function AuroraBackdrop({
  className,
  intensity = "soft",
  grid = true,
  noise = true,
}: AuroraBackdropProps) {
  const strong = intensity === "strong";
  return (
    <div
      aria-hidden="true"
      className={cx("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {/* لکه‌های نورانی شناور */}
      <div
        className={cx(
          "absolute -top-32 right-[8%] h-[28rem] w-[28rem] rounded-full bg-isds/50 blur-[120px] motion-safe:animate-aurora-a",
          strong && "bg-isds/60"
        )}
      />
      <div
        className={cx(
          "absolute top-[30%] -left-40 h-[32rem] w-[32rem] rounded-full bg-royal/40 blur-[130px] motion-safe:animate-aurora-b",
          strong && "bg-royal/50"
        )}
      />
      <div
        className={cx(
          "absolute -bottom-44 right-[30%] h-[30rem] w-[30rem] rounded-full bg-signal-green/20 blur-[140px] motion-safe:animate-aurora-c"
        )}
      />
      <div
        className={cx(
          "absolute top-[12%] left-[38%] h-72 w-72 rounded-full bg-signal-orange/10 blur-[110px] motion-safe:animate-aurora-b"
        )}
      />

      {/* شبکه خطوط راهنما */}
      {grid ? <div className="absolute inset-0 bg-grid-lines" /> : null}

      {/* وینیت لبه‌ها */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(8,31,78,0.55)_100%)]" />

      {/* نویز */}
      {noise ? (
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
          style={{ backgroundImage: NOISE_URI }}
        />
      ) : null}
    </div>
  );
}

/** نویز مستقل — برای بخش‌های روشن، بسیار ظریف */
export function NoiseOverlay({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx("pointer-events-none absolute inset-0 opacity-[0.035]", className)}
      style={{ backgroundImage: NOISE_URI }}
    />
  );
}
