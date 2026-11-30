"use client";

import { useEffect, useRef } from "react";
import { cx } from "@/lib/persian";

/* ===========================================================================
   میدان ذرات تعاملی — Interactive Particle Network
   نسخه زنده و تعاملی «شبکه داده» برند ISDS روی Canvas:
   - گره‌ها با حرکت آرام شنا می‌کنند و در نزدیکی هم به هم متصل می‌شوند
   - نشانگر موس مانند یک گره انرژی عمل می‌کند و شبکه را روشن می‌کند
   - توقف کامل رندر وقتی خارج از دید یا تب مخفی است (صرفه‌جویی باتری/CPU)
   - با prefers-reduced-motion تنها یک فریم ثابت رندر می‌شود
   - کاملاً داخلی؛ هیچ وابستگی خارجی ندارد
   =========================================================================== */

interface ParticleProps {
  className?: string;
  /** رنگ خطوط و گره‌ها */
  tone?: "white" | "navy";
  /** تراکم گره‌ها (عدد پایه در هر ۱۰۰هزار پیکسل) */
  density?: number;
  seed?: number;
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

/* RNG قطعی — برای ثبات اولیه بدون فلش بصری */
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COLORS = {
  white: { node: "255,255,255", accent: "66,99,252" },
  navy: { node: "16,45,109", accent: "66,99,252" },
} as const;

export function ParticleField({
  className,
  tone = "white",
  density = 9,
  seed = 11,
}: ParticleProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let running = false;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: Node[] = [];
    const mouse = { x: -9999, y: -9999, active: false };

    /* رنگ‌ها با آلفا ساخته می‌شوند */
    const palette = COLORS[tone];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      /* تعداد گره بر اساس مساحت — سقف ۹۰ برای کارایی */
      const count = Math.min(
        90,
        Math.max(18, Math.round((width * height * density) / 100000))
      );
      const rand = mulberry32(seed + count);
      nodes = Array.from({ length: count }, () => ({
        x: rand() * width,
        y: rand() * height,
        vx: (rand() - 0.5) * 0.22,
        vy: (rand() - 0.5) * 0.22,
        r: rand() > 0.85 ? 2.4 : rand() > 0.5 ? 1.7 : 1.2,
      }));
    };

    const LINK_DIST = 130;
    const MOUSE_DIST = 190;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      /* حرکت گره‌ها */
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        /* بازتاب از لبه‌ها */
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        n.x = Math.min(Math.max(n.x, -20), width + 20);
        n.y = Math.min(Math.max(n.y, -20), height + 20);
      }

      /* اتصالات گره به گره */
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.34;
            ctx.strokeStyle = `rgba(${palette.node},${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      /* اتصال موس به شبکه — هاله آبی ISDS */
      if (mouse.active) {
        for (const n of nodes) {
          const dist = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (dist < MOUSE_DIST) {
            const alpha = (1 - dist / MOUSE_DIST) * 0.5;
            ctx.strokeStyle = `rgba(${palette.accent},${alpha})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();

            /* گره‌های نزدیک موس کمی روشن‌تر می‌شوند */
            ctx.fillStyle = `rgba(${palette.accent},${alpha * 0.9})`;
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r + 0.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        /* هاله موس */
        const glow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          110
        );
        glow.addColorStop(0, `rgba(${palette.accent},0.14)`);
        glow.addColorStop(1, `rgba(${palette.accent},0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 110, 0, Math.PI * 2);
        ctx.fill();
      }

      /* گره‌ها */
      for (const n of nodes) {
        ctx.fillStyle = `rgba(${palette.node},0.75)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw();
      raf = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = window.requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    };

    /* فریم ثابت برای reduced-motion */
    const staticDraw = () => {
      build();
      draw();
    };

    build();
    if (reduce) {
      staticDraw();
      const onResizeStatic = () => staticDraw();
      window.addEventListener("resize", onResizeStatic);
      return () => window.removeEventListener("resize", onResizeStatic);
    }

    /* رندر فقط وقتی در دید است */
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) start();
        else stop();
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    /* توقف در تب مخفی */
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onResize = () => {
      build();
    };
    window.addEventListener("resize", onResize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x > -40 &&
        mouse.x < rect.width + 40 &&
        mouse.y > -40 &&
        mouse.y < rect.height + 40;
    };
    const onPointerLeave = () => {
      mouse.active = false;
    };
    const parent = canvas.parentElement ?? canvas;
    parent.addEventListener("pointermove", onPointerMove, { passive: true });
    parent.addEventListener("pointerleave", onPointerLeave);

    start();

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [tone, density, seed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cx("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}
