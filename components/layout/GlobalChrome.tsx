"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { useReducedMotion } from "@/lib/hooks";

/** Orange scroll-progress hairline at the very top. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-signal"
      style={{ scaleX }}
    />
  );
}

/** Lenis smooth scrolling — disabled under reduced motion. Loaded lazily. */
export function SmoothScroll() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    let destroyed = false;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    import("lenis").then(({ default: Lenis }) => {
      if (destroyed) return;
      lenis = new Lenis({ lerp: 0.12, anchors: { offset: -80 } });
      (window as unknown as { __lenis?: unknown }).__lenis = lenis;
      const loop = (t: number) => {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });
    return () => {
      destroyed = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, [reduced]);
  return null;
}

/** Diamond cursor — desktop fine pointer only; native cursor otherwise. */
export function DiamondCursor() {
  const reduced = useReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setEnabled(fine && !reduced);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-diamond-cursor");
    let x = -100, y = -100, cx = x, cy = y, scale = 1, target = 1, raf = 0, visible = false;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible && dot.current) {
        visible = true;
        cx = x;
        cy = y;
        dot.current.style.opacity = "1";
      }
      const el = e.target as Element | null;
      target = el?.closest("a, button, [role=button], [role=tab], [role=slider], label, summary") ? 2.6 : 1;
    };
    const leave = () => {
      visible = false;
      if (dot.current) dot.current.style.opacity = "0";
    };
    const loop = () => {
      cx += (x - cx) * 0.35;
      cy += (y - cy) * 0.35;
      scale += (target - scale) * 0.2;
      if (dot.current)
        dot.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) rotate(45deg) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      root.classList.remove("has-diamond-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] size-2.5 bg-signal opacity-0 transition-opacity duration-200"
    />
  );
}

/** Floating WhatsApp button with hover label. */
export function WhatsAppFab() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 md:bottom-7 md:right-7"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block">
        Chat on WhatsApp
      </span>
      <span className="grid size-14 place-items-center rounded-full bg-whatsapp text-ink shadow-[0_10px_30px_-8px_rgb(37_211_102/0.6)] transition-transform duration-300 group-hover:scale-105">
        <MessageCircle className="size-6" aria-hidden />
      </span>
    </a>
  );
}
