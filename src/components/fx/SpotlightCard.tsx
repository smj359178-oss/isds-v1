"use client";

import { useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/persian";

/* ===========================================================================
   کارت نورافکن — Spotlight Card
   هاله نور هنگام هاور، نشانگر موس را دنبال می‌کند و حاشیه گرادیانی
   برند (ISDS → Royal) روی کارت روشن می‌شود. بدون تصویر خارجی.
   =========================================================================== */

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** زمینه تیره یا روشن */
  tone?: "light" | "dark";
  /** اگر true، کارت با هاور کمی بلند می‌شود */
  lift?: boolean;
  as?: "div" | "article" | "li";
  onClick?: () => void;
}

export function SpotlightCard({
  children,
  className,
  tone = "light",
  lift = true,
  as = "div",
  onClick,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleLeave = () => setPos((p) => ({ ...p, active: false }));

  const Tag = as as "div";

  const style: CSSProperties = {
    "--mx": `${pos.x}%`,
    "--my": `${pos.y}%`,
  } as CSSProperties;

  return (
    <Tag
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      style={style}
      className={cx(
        "spotlight-card group relative flex h-full flex-col overflow-hidden rounded-2xl",
        tone === "light" ? "spotlight-light" : "spotlight-dark",
        lift && "transition-all duration-300 hover:-translate-y-1.5",
        className
      )}
    >
      {children}
    </Tag>
  );
}

/* ===========================================================================
   کارت سه‌بعدی چرخان — Tilt Card
   چرخش واقعی سه‌بعدی بر اساس موقعیت موس + برق سطح (sheen)
   =========================================================================== */

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** حداکثر زاویه چرخش (درجه) */
  max?: number;
}

export function TiltCard({ children, className, max = 8 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState("");
  const [sheen, setSheen] = useState({ x: 50, y: 50, on: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * max * 2;
    const rotateX = (0.5 - py) * max * 2;
    setTransform(
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`
    );
    setSheen({ x: px * 100, y: py * 100, on: true });
  };

  const handleLeave = () => {
    setTransform("perspective(900px) rotateX(0deg) rotateY(0deg)");
    setSheen((s) => ({ ...s, on: false }));
  };

  return (
    <div ref={ref} className={cx("tilt-card relative", className)}>
      <div
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="h-full w-full transition-transform duration-200 ease-out will-change-transform"
        style={{ transform }}
      >
        {children}
      </div>
      {/* برق سطح */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: sheen.on ? 1 : 0,
          background: `radial-gradient(420px circle at ${sheen.x}% ${sheen.y}%, rgba(255,255,255,0.14), transparent 55%)`,
        }}
      />
    </div>
  );
}

/* ===========================================================================
   دکمه مغناطیسی — Magnetic Wrapper
   عنصر داخل آن به سمت موس کشیده می‌شود (اثر مغناطیسی)
   =========================================================================== */

export function Magnetic({
  children,
  className,
  strength = 0.3,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * strength, y: y * strength });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cx("inline-block", className)}
    >
      <div
        className="transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      >
        {children}
      </div>
    </div>
  );
}
