"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Scroll reveals without an animation library (keeps first-load JS small).
 * Server HTML is always visible. On mount, elements that are still below the fold
 * are hidden and then fade + rise 16px when they enter the viewport. Elements already
 * on screen are left alone, so nothing above the fold ever flashes or delays LCP.
 * Reduced motion: the global CSS override makes the transition instant.
 */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.dataset.reveal = "pending";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "in";
        io.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Fade + 16px rise when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Comp = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <Comp
      ref={ref as React.Ref<never>}
      className={className}
      data-reveal-self=""
      style={delay ? ({ "--reveal-delay": `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </Comp>
  );
}

/** Children marked with <StaggerItem> reveal one after another. */
export function Stagger({
  children,
  className,
  gap = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  gap?: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  useEffect(() => {
    ref.current?.querySelectorAll<HTMLElement>("[data-stagger-item]").forEach((item, i) => {
      item.style.setProperty("--reveal-delay", `${i * gap}s`);
    });
  }, [gap, ref]);
  return (
    <div ref={ref} className={className} data-reveal-group="">
      {children}
    </div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={className} data-stagger-item="">
      {children}
    </div>
  );
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/** Counts up to `value` once visible. Final value is rendered on the server for no-JS / reduced motion. */
export function CountUp({
  value,
  format = (n) => Math.round(n).toLocaleString("en-IN"),
  duration = 1.4,
  className,
}: {
  value: number;
  format?: (n: number) => string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(format(value));
  const from = useRef(0);
  const seen = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const a = from.current;
      from.current = value;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / (duration * 1000));
        setDisplay(format(a + (value - a) * easeOut(t)));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (reduced) {
      from.current = value;
      setDisplay(format(value));
      return;
    }
    if (seen.current) {
      run();
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.current = true;
        io.disconnect();
        run();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
