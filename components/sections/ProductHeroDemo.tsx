"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Check, CheckCheck, FileText, PhoneCall, BellRing } from "lucide-react";
import { AiCore } from "@/components/visual/AiCore";
import { Waveform } from "@/components/sections/Waveform";
import { cn } from "@/lib/utils";

/**
 * Product hero visual: one sample lead moving through the system —
 * captured → AI call → qualified → WhatsApp → ready for sales.
 * Loops while on screen; shows the finished state under reduced motion.
 */
const STEPS = 5;
const STEP_MS = 1900;
const HOLD_MS = 2600;

const transcript = [
  { who: "AI", text: "Hi Priya, this is Ravi from Skyline Homes — you asked about our Kondapur project?" },
  { who: "Lead", text: "Yes, a 3 BHK for my family." },
  { who: "AI", text: "Great. What budget and timeline are you planning?" },
  { who: "Lead", text: "Around 1.2 crore, in the next three months." },
];

export function ProductHeroDemo({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(STEPS);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let io: IntersectionObserver | null = null;
    let timer = 0;
    const start = () => {
      io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.2 });
      io.observe(el);
      setStep(0);
    };
    // Wait until the page has finished loading, then for idle time, so the demo never competes with first paint.
    const schedule = () => {
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      timer = window.setTimeout(() => (idle ? idle(start, { timeout: 2000 }) : start()), 1200);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", schedule);
      io?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!live) return;
    const t = setTimeout(() => setStep((s) => (s >= STEPS ? 0 : s + 1)), step >= STEPS ? HOLD_MS : STEP_MS);
    return () => clearTimeout(t);
  }, [live, step]);

  const on = (n: number) => step >= n;
  const lines = step <= 1 ? 0 : step === 2 ? 2 : transcript.length;

  return (
    <div ref={ref} className={cn("relative", className)} aria-label="Illustration: a sample lead being called, qualified and followed up" role="img">
      <div aria-hidden className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgb(232_68_26/0.16),transparent)]" />

      <div aria-hidden className="relative overflow-hidden rounded-[28px] border border-line-dark bg-ink-2/90 p-4 shadow-[0_40px_120px_-50px_rgb(0_0_0/0.9)] backdrop-blur sm:p-5">
        {/* header */}
        <div className="flex items-center justify-between text-[12px]">
          <span className="flex items-center gap-2 font-semibold text-white">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-60 motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-signal" />
            </span>
            Live lead
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wide text-muted-dark-2">Sample · Illustrative</span>
        </div>

        {/* progress rail */}
        <ol className="mt-4 grid grid-cols-5 gap-1.5">
          {["Capture", "Call", "Qualify", "Follow up", "Close"].map((s, i) => (
            <li key={s} className="min-w-0">
              <span className={cn("block h-1 rounded-full transition-colors duration-500", on(i) ? "bg-signal" : "bg-ink-3")} />
              <span className={cn("mt-1.5 block truncate text-[10px] font-semibold uppercase tracking-wide transition-colors sm:text-[11px]", on(i) ? "text-white" : "text-muted-dark-2/60")}>
                {s}
              </span>
            </li>
          ))}
        </ol>

        {/* 1 · lead card */}
        <div className={cn("phd-in mt-4 flex items-center gap-3 rounded-2xl border border-line-dark bg-ink p-3", on(0) && "is-in")}>
          <span className="grid size-10 flex-none place-items-center rounded-full bg-ink-3 text-[15px] font-bold text-white">P</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold text-white">Priya Sharma</p>
            <p className="flex items-center gap-1.5 truncate text-[12px] text-muted-dark-2">
              <Camera className="size-3.5 flex-none" /> Instagram ad · Kondapur 3 BHK launch
            </p>
          </div>
          <span className="flex-none rounded-full bg-champagne-soft px-2.5 py-1 font-mono text-[11px] text-champagne">4s ago</span>
        </div>

        {/* 2 · AI call */}
        <div className={cn("phd-in mt-3 rounded-2xl border p-3 transition-colors duration-500", on(1) && "is-in", on(1) && step < 3 ? "border-signal/40 bg-signal-soft" : "border-line-dark bg-ink")}>
          <div className="flex items-center gap-3">
            <div className="size-12 flex-none">
              <AiCore active={step >= 1 && step < 3} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-[13px] font-semibold text-white">
                <PhoneCall className="size-3.5 flex-none text-signal" /> <span className="truncate">AI agent calling<span className="hidden font-normal text-muted-dark-2 sm:inline"> · Telugu / English</span></span>
              </p>
              <Waveform active={step >= 1 && step < 3} bars={28} className="mt-1.5 h-5 w-full justify-between" />
            </div>
            <span className="flex-none font-mono text-[12px] text-muted-dark-2">{step >= 3 ? "00:58" : step === 2 ? "00:31" : "00:06"}</span>
          </div>
          <div className="mt-2 min-h-[118px] space-y-1.5 text-[12.5px] leading-snug sm:min-h-[100px]">
            {transcript.slice(0, Math.max(lines, on(1) ? 1 : 0)).map((l, i) => (
              <p key={i} className="phd-line">
                <span className={cn("mr-1.5 font-semibold", l.who === "AI" ? "text-signal" : "text-muted-dark-2")}>{l.who}:</span>
                <span className={l.who === "AI" ? "text-white" : "text-muted-dark"}>{l.text}</span>
              </p>
            ))}
          </div>
        </div>

        {/* 3 · qualified + 4 · WhatsApp */}
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1.15fr]">
          <div className={cn("phd-in rounded-2xl border border-line-dark bg-ink p-3", on(3) && "is-in")}>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-dark-2">Qualified</p>
            <div className="mt-2 flex items-center gap-3">
              <svg viewBox="0 0 36 36" className="size-12 flex-none -rotate-90">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--color-ink-3)" strokeWidth="3.5" />
                <circle
                  cx="18" cy="18" r="15.5" fill="none" stroke="var(--color-signal)" strokeWidth="3.5" strokeLinecap="round"
                  strokeDasharray="97.4" strokeDashoffset={on(3) ? 97.4 * 0.08 : 97.4}
                  className="transition-[stroke-dashoffset] duration-1000 ease-out"
                />
              </svg>
              <div>
                <p className="font-mono text-2xl font-bold leading-none text-white">92</p>
                <p className="mt-1 text-[11px] text-muted-dark-2">lead score</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["3 BHK", "₹1.2 Cr", "< 3 months"].map((t) => (
                <span key={t} className="flex items-center gap-1 rounded-full border border-champagne/40 bg-champagne-soft px-2 py-0.5 text-[11.5px] font-semibold text-white">
                  <Check className="size-3 text-champagne" /> {t}
                </span>
              ))}
            </div>
          </div>
          <div className={cn("phd-in rounded-2xl border border-line-dark bg-[#0b141a] p-3", on(3) && "is-in")} style={{ transitionDelay: on(3) ? "0.35s" : "0s" }}>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-dark-2">WhatsApp</p>
            <p className="mt-2 rounded-xl rounded-tr-sm bg-[#005c4b] px-3 py-2 text-[12.5px] leading-snug text-white">
              Hi Priya! Here&apos;s the floor plan &amp; price sheet. Saturday 11 AM for a site visit?
              <CheckCheck className="ml-1 inline size-3.5 text-[#53bdeb]" />
            </p>
            <p className="mt-2 flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-[12px] text-white">
              <FileText className="size-4 flex-none text-champagne" /> Kondapur-floor-plans.pdf
            </p>
          </div>
        </div>

        {/* 5 · ready for sales */}
        <div className={cn("phd-in mt-3 flex items-center gap-3 rounded-2xl bg-signal px-4 py-3 text-ink", on(4) && "is-in")}>
          <BellRing className="size-5 flex-none" />
          <p className="min-w-0 flex-1 text-[13.5px] font-bold leading-snug">Ready for sales call · Site visit Sat 11 AM</p>
          <span className="hidden flex-none rounded-full bg-ink/15 px-2.5 py-1 text-[11px] font-bold sm:inline">Team notified</span>
        </div>
      </div>
    </div>
  );
}
