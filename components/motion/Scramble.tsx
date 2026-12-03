"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789◆/·";

/**
 * Text that "decodes" from random glyphs when it first scrolls into view.
 * The real text is server-rendered and exposed to assistive tech; only the
 * visual copy animates (direct DOM writes, no re-renders). Skipped under
 * reduced motion.
 */
export function Scramble({ text, className, duration = 700 }: { text: string; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const frame = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const shown = Math.floor(t * text.length);
        let out = text.slice(0, shown);
        for (let i = shown; i < text.length; i++) {
          const c = text[i];
          out += c === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        el.textContent = out;
        if (t < 1) raf = requestAnimationFrame(frame);
        else el.textContent = text;
      };
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        // Let the page settle first, so first paint always shows the real text.
        setTimeout(run, 250);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text, duration]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {/* The invisible copy fixes the box size, so scrambled glyphs never re-wrap or shift layout. */}
      <span aria-hidden className="relative inline-block">
        <span className="invisible">{text}</span>
        <span ref={ref} className="absolute inset-0 overflow-hidden">
          {text}
        </span>
      </span>
    </span>
  );
}
