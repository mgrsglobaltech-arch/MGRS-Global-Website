"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Flame, Megaphone, MessageCircle, PhoneCall, Target } from "lucide-react";
import { cn } from "@/lib/utils";

/** Illustrative month for one advertiser — sample numbers, labelled as such. */
const STAGES = [
  { label: "Leads from Meta ads", value: 1240, note: "Facebook & Instagram lead forms" },
  { label: "Called by the AI agent", value: 1215, note: "every lead, in your voice" },
  { label: "Picked up & talked", value: 893, note: "the rest get WhatsApp + a retry" },
  { label: "Qualified", value: 402, note: "budget, timeline & interest confirmed" },
  { label: "Booked with your team", value: 168, note: "visits, demos & appointments" },
] as const;

const SOURCES = [
  { label: "Instagram", value: 712, icon: Camera, tone: "bg-signal" },
  { label: "Facebook", value: 528, icon: Megaphone, tone: "bg-[#FFB08F]" },
] as const;

const BUCKETS = [
  { label: "Hot", sub: "Ready for a sales call", value: 168, icon: Flame, tone: "border-signal/50 bg-signal-soft text-signal" },
  { label: "Warm", sub: "Call back scheduled", value: 141, icon: PhoneCall, tone: "border-[#FFB08F]/40 bg-[#FFB08F]/10 text-[#FFB08F]" },
  { label: "Nurture", sub: "WhatsApp follow-ups", value: 93, icon: MessageCircle, tone: "border-line-dark bg-ink text-muted-dark" },
] as const;

const fmt = (n: number) => n.toLocaleString("en-IN");

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setSeen(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

function Count({ to, run, ms = 1200 }: { to: number; run: boolean; ms?: number }) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!run) return setV(0);
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, ms]);
  return <>{fmt(v)}</>;
}

/** Dashboard infographic: how many leads come in, get called, qualified and booked. */
export function LeadFunnel() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const max = STAGES[0].value;
  const total = SOURCES.reduce((a, s) => a + s.value, 0);

  return (
    <div ref={ref} className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
      {/* Funnel */}
      <div>
        <ol className="space-y-3.5">
          {STAGES.map((s, i) => {
            const prev = i > 0 ? STAGES[i - 1].value : null;
            const pct = prev ? Math.round((s.value / prev) * 100) : null;
            return (
              <li key={s.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="min-w-0 text-[14px] font-semibold text-white">
                    {s.label} <span className="hidden font-normal text-muted-dark-2 sm:inline">· {s.note}</span>
                  </p>
                  <p className="flex flex-none items-baseline gap-2">
                    {pct !== null && <span className="rounded-full bg-ink-3 px-2 py-0.5 font-mono text-[11px] text-muted-dark">{pct}%</span>}
                    <span className="font-mono text-[18px] font-semibold text-white tabular-nums">
                      <Count to={s.value} run={seen} />
                    </span>
                  </p>
                </div>
                <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-ink-3">
                  <span
                    className={cn("fb-bar block h-full rounded-full", i === STAGES.length - 1 ? "bg-signal" : "bg-champagne/55")}
                    style={{
                      width: `${Math.max(4, (s.value / max) * 100)}%`,
                      transform: seen ? "scaleX(1)" : "scaleX(0)",
                      transitionDelay: `${i * 0.12}s`,
                    }}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Sources + after qualifying */}
      <div className="flex flex-col gap-5">
        <div className="rounded-2xl border border-line-dark bg-ink p-4">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-dark-2">Where leads came from</p>
          <div className="mt-3 flex h-3 gap-[2px] overflow-hidden rounded-full">
            {SOURCES.map((s) => (
              <span
                key={s.label}
                className={cn("fb-bar h-full first:rounded-l-full last:rounded-r-full", s.tone)}
                style={{ width: `${(s.value / total) * 100}%`, transform: seen ? "scaleX(1)" : "scaleX(0)" }}
              />
            ))}
          </div>
          <ul className="mt-3 flex justify-between text-[13px]">
            {SOURCES.map((s) => (
              <li key={s.label} className="flex items-center gap-1.5 text-muted-dark">
                <span className={cn("size-2 rounded-full", s.tone)} aria-hidden />
                <s.icon className="size-3.5" aria-hidden /> {s.label}
                <span className="font-mono text-white">{fmt(s.value)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-dark-2">After qualifying · 402 leads</p>
          <ul className="mt-3 grid grid-cols-3 gap-2">
            {BUCKETS.map((b) => (
              <li key={b.label} className={cn("rounded-2xl border p-3", b.tone)}>
                <b.icon className="size-4" aria-hidden />
                <p className="mt-2 font-mono text-[22px] font-semibold leading-none text-white tabular-nums">
                  <Count to={b.value} run={seen} />
                </p>
                <p className="mt-1.5 text-[13px] font-bold">{b.label}</p>
                <p className="text-[11px] leading-snug text-muted-dark-2">{b.sub}</p>
              </li>
            ))}
          </ul>
        </div>

        <p className="flex items-start gap-2 rounded-2xl border border-champagne/35 bg-champagne-soft px-4 py-3 text-[14px] font-semibold leading-snug text-white">
          <Target className="mt-0.5 size-4 flex-none text-champagne" aria-hidden />
          Your sales team calls 168 ready-to-buy leads — not 1,240 cold ones.
        </p>
      </div>
    </div>
  );
}
