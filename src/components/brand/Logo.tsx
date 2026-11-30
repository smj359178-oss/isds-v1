"use client";

import { Link } from "react-router-dom";
import { cx } from "@/lib/persian";

/* ===========================================================================
   لوگوی برند ISDS — بر پایه راهنمای لوگو:
   - نشان (Sub-brand Mark): شبکه داده — گره مرکزی و گره‌های متصل (گرید ۴۸×۴۸،
     ضخامت خط ۲٫۵، انتهای خطوط گرد) — نماد داده، هوش و شبکه
   - نام‌واره ISDS
   - نام کامل فارسی مرکز
   واریانت‌ها: color (سفید زمینه) / white (زمینه تیره)
   =========================================================================== */

type LogoVariant = "color" | "white";
type LogoSize = "sm" | "md" | "lg";

interface LogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  /** نمایش نام کامل فارسی زیر نام‌واره */
  showPersianName?: boolean;
  className?: string;
}

const SIZE_MAP: Record<LogoSize, { mark: number; word: string; name: string; gap: string }> = {
  sm: { mark: 32, word: "text-base", name: "text-[9px]", gap: "gap-2" },
  md: { mark: 44, word: "text-2xl", name: "text-[11px]", gap: "gap-3" },
  lg: { mark: 56, word: "text-3xl", name: "text-xs", gap: "gap-3" },
};

/** نشان شبکه داده ISDS — گره‌ها و اتصالات در گرید ۴۸×۴۸ */
export function LogoMark({
  size = 44,
  variant = "color",
  className,
}: {
  size?: number;
  variant?: LogoVariant;
  className?: string;
}) {
  const isWhite = variant === "white";
  const uid = isWhite ? "w" : "c";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="نشان ISDS"
      className={cx("shrink-0", className)}
    >
      <defs>
        <linearGradient id={`isds-bg-${uid}`} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#19419C" />
          <stop offset="1" stopColor="#081F4E" />
        </linearGradient>
      </defs>
      {/* زمینه نشان */}
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="12"
        fill={isWhite ? "none" : `url(#isds-bg-${uid})`}
        stroke={isWhite ? "currentColor" : "none"}
        strokeWidth={isWhite ? 1.5 : 0}
        opacity={isWhite ? 0.9 : 1}
      />
      {/* اتصالات — خط با انتهای گرد و ضخامت ۲٫۵ (طبق راهنمای آیکون‌ها) */}
      <g
        stroke={isWhite ? "currentColor" : "#FFFFFF"}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.85"
      >
        <line x1="24" y1="24" x2="13.5" y2="13.5" />
        <line x1="24" y1="24" x2="34.5" y2="13.5" />
        <line x1="24" y1="24" x2="13.5" y2="34.5" />
        <line x1="24" y1="24" x2="34.5" y2="34.5" />
        <line x1="13.5" y1="13.5" x2="34.5" y2="13.5" opacity="0.5" />
        <line x1="13.5" y1="34.5" x2="34.5" y2="34.5" opacity="0.5" />
      </g>
      {/* گره مرکزی */}
      <circle
        cx="24"
        cy="24"
        r="5"
        fill={isWhite ? "currentColor" : "#FFFFFF"}
      />
      {/* گره‌های فرعی */}
      <g fill={isWhite ? "currentColor" : "#FFFFFF"} opacity="0.95">
        <circle cx="13.5" cy="13.5" r="3.4" />
        <circle cx="34.5" cy="13.5" r="3.4" />
        <circle cx="13.5" cy="34.5" r="3.4" />
        <circle cx="34.5" cy="34.5" r="3.4" />
      </g>
      {/* نقطه تأکیدی آبی ISDS */}
      <circle cx="24" cy="24" r="2" fill={isWhite ? "transparent" : "#4263FC"} />
    </svg>
  );
}

/** لوگوی کامل: نشان + نام‌واره ISDS + نام کامل فارسی */
export function Logo({
  variant = "color",
  size = "md",
  showPersianName = true,
  className,
}: LogoProps) {
  const s = SIZE_MAP[size];
  const isWhite = variant === "white";
  return (
    <span
      className={cx(
        "inline-flex flex-row items-center",
        s.gap,
        isWhite ? "text-white" : "text-navy",
        className
      )}
    >
      <LogoMark size={s.mark} variant={variant} />
      <span className="flex flex-col items-start leading-none">
        <span
          className={cx(
            "font-latin font-extrabold tracking-wide",
            s.word
          )}
          aria-hidden="true"
        >
          ISDS
        </span>
        {showPersianName ? (
          <span
            className={cx(
              s.name,
              "mt-1.5 font-medium leading-tight text-start",
              isWhite ? "text-white/80" : "text-slate"
            )}
          >
            مرکز سیستم‌های اطلاعات و علوم داده شریف
          </span>
        ) : null}
      </span>
    </span>
  );
}

/** لوگوی قابل کلیک برای هدر و فوتر */
export function LogoLink({
  variant = "color",
  size = "md",
  href = "/",
  showPersianName = true,
}: {
  variant?: LogoVariant;
  size?: LogoSize;
  href?: string;
  showPersianName?: boolean;
}) {
  return (
    <Link
to={href}
      className="rounded-lg outline-offset-4 transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-isds"
      aria-label="مرکز سیستم‌های اطلاعات و علوم داده شریف — صفحه اصلی"
    >
      <Logo variant={variant} size={size} showPersianName={showPersianName} />
    </Link>
  );
}
