"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Camera,
  Car,
  CheckCheck,
  GraduationCap,
  Home,
  Megaphone,
  PhoneCall,
  Sparkles,
  Stethoscope,
  Wrench,
  ArrowRight,
} from "lucide-react";
import { industries } from "@/content/industries";
import { Waveform } from "@/components/sections/Waveform";
import { cn } from "@/lib/utils";

const industrySlug: Record<string, string> = { auto: "automobile-dealers", local: "local-services" };

const icons: Record<string, React.ElementType> = {
  "real-estate": Building2,
  education: GraduationCap,
  healthcare: Stethoscope,
  auto: Car,
  interiors: Home,
  local: Wrench,
};

const CYCLE_MS = 8000;

/**
 * Light panel: pick an industry and watch a realistic (sample) lead go from ad form →
 * AI call → qualified → WhatsApp follow-up. Auto-advances while in view until the visitor interacts.
 */
export function UseCases() {
  const [idx, setIdx] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % industries.length), CYCLE_MS);
    return () => clearTimeout(t);
  }, [idx, auto, inView, paused]);

  const pick = (i: number) => {
    setAuto(false);
    setIdx(i);
  };

  const ind = industries[idx];
  const SourceIcon = ind.lead.source === "Instagram ad" ? Camera : Megaphone;
  const running = auto && inView && !paused;

  return (
    <section ref={ref} aria-labelledby="uses-title" className="light-panel py-20 md:py-28">
      <div className="container-x">
        <div className="text-center">
          <h2 id="uses-title" className="h2 mx-auto max-w-3xl">Made for businesses that run lead ads.</h2>
          <p className="mx-auto mt-4 max-w-xl text-[17px] text-muted">Pick your industry and watch one lead go from ad form to booked — in minutes.</p>
        </div>

        <div
          className="mt-12 grid gap-4 lg:grid-cols-[300px_1fr] lg:gap-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* Industry picker: horizontal chips on mobile, vertical list on desktop */}
          <div
            role="tablist"
            aria-label="Industry"
            className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {industries.map((it, i) => {
              const Icon = icons[it.id] ?? Wrench;
              const active = i === idx;
              return (
                <button
                  key={it.id}
                  role="tab"
                  id={`uc-tab-${it.id}`}
                  aria-selected={active}
                  aria-controls="uc-panel"
                  onClick={() => pick(i)}
                  className={cn(
                    "relative flex flex-none snap-start items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-all lg:w-full",
                    active ? "border-ink bg-ink text-white shadow-[0_18px_40px_-20px_rgb(10_10_11/0.6)]" : "border-ink/[0.08] bg-white text-ink hover:border-ink/25",
                  )}
                >
                  <span className={cn("grid size-9 flex-none place-items-center rounded-xl", active ? "bg-signal text-ink" : "bg-paper text-ink")}>
                    <Icon className="size-[18px]" aria-hidden />
                  </span>
                  <span className="whitespace-nowrap text-[15px] font-semibold">{it.name}</span>
                  {active && running && (
                    <span key={idx} aria-hidden className="uc-progress absolute inset-x-0 bottom-0 h-[3px] origin-left bg-signal" style={{ animationDuration: `${CYCLE_MS}ms` }} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Live call flow */}
          <div
            id="uc-panel"
            role="tabpanel"
            aria-labelledby={`uc-tab-${ind.id}`}
            className="relative overflow-hidden rounded-[28px] bg-ink p-4 text-white shadow-[0_40px_90px_-45px_rgb(10_10_11/0.7)] sm:p-6"
          >
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(232_68_26/0.18),transparent)]" />
            <div className="relative flex items-center justify-between text-[12px] text-muted-dark-2">
              <span className="flex items-center gap-2 font-semibold text-white">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-60" />
                  <span className="relative size-2 rounded-full bg-signal" />
                </span>
                Live call flow
              </span>
              <span className="illustrative !text-white/60">Sample lead · Illustrative</span>
            </div>

            <ol key={ind.id} className="relative mt-5 grid gap-3 md:grid-cols-2">
              {/* 1 · Lead arrives */}
              <li className="uc-step rounded-2xl border border-line-dark bg-ink-2 p-4" style={{ ["--d" as string]: "0s" }}>
                <StepLabel n={1} text="New lead" time="just now" />
                <div className="mt-3 flex items-center gap-3">
                  <span className="grid size-10 flex-none place-items-center rounded-full bg-ink-3 text-[15px] font-bold">{ind.lead.name[0]}</span>
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-semibold">{ind.lead.name}</p>
                    <p className="flex items-center gap-1.5 truncate text-[12px] text-muted-dark-2">
                      <SourceIcon className="size-3.5 flex-none" aria-hidden /> {ind.lead.source} · {ind.lead.city}
                    </p>
                  </div>
                </div>
                <p className="mt-3 truncate rounded-lg bg-ink px-3 py-2 text-[12px] text-muted-dark">
                  Campaign: <span className="text-white">{ind.lead.campaign}</span>
                </p>
              </li>

              {/* 2 · AI calls */}
              <li className="uc-step rounded-2xl border border-signal/40 bg-signal-soft p-4" style={{ ["--d" as string]: "0.9s" }}>
                <StepLabel n={2} text="AI calling" time="00:12" icon={<PhoneCall className="size-3.5" aria-hidden />} />
                <Waveform active bars={26} className="mt-3 h-8 w-full justify-between" />
                <p className="mt-3 text-[14px] leading-snug">
                  <span className="font-semibold text-signal">AI: </span>&ldquo;{ind.question}&rdquo;
                </p>
              </li>

              {/* 3 · Lead answers */}
              <li className="uc-step rounded-2xl border border-line-dark bg-ink-2 p-4" style={{ ["--d" as string]: "2.2s" }}>
                <StepLabel n={3} text="Lead answers" time="00:31" />
                <p className="mt-3 rounded-2xl rounded-tl-sm bg-ink-3 px-3.5 py-2.5 text-[14px] leading-snug text-muted-dark">&ldquo;{ind.reply}&rdquo;</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {ind.tags.map((t, i) => (
                    <span key={t} className="uc-tag rounded-full border border-line-dark bg-ink px-2.5 py-1 text-[12px] font-semibold" style={{ ["--d" as string]: `${2.8 + i * 0.25}s` }}>
                      {t}
                    </span>
                  ))}
                </div>
              </li>

              {/* 4 · Qualified + WhatsApp */}
              <li className="uc-step flex flex-col rounded-2xl border border-line-dark bg-ink-2 p-4" style={{ ["--d" as string]: "3.6s" }}>
                <StepLabel n={4} text="Qualified & followed up" time="00:58" icon={<Sparkles className="size-3.5" aria-hidden />} />
                <div className="mt-3 flex items-center gap-3">
                  <span className="font-mono text-2xl font-bold text-white">{ind.score}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink-3">
                    <span className="uc-bar block h-full rounded-full bg-signal" style={{ ["--w" as string]: `${ind.score}%` }} />
                  </div>
                  <span className="text-[11px] uppercase tracking-wide text-muted-dark-2">score</span>
                </div>
                <p className="uc-tag mt-3 ml-auto max-w-[95%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-3 py-2 text-[13px] leading-snug" style={{ ["--d" as string]: "4.3s" }}>
                  {ind.followUp}
                  <CheckCheck className="ml-1 inline size-3.5 text-[#53bdeb]" aria-hidden />
                </p>
                <p className="uc-tag mt-3 flex items-center gap-2 text-[13px] font-semibold text-white" style={{ ["--d" as string]: "5s" }}>
                  <span className="size-2 rotate-45 bg-signal" aria-hidden /> {ind.outcome}
                </p>
              </li>
            </ol>
            <Link
              href={`/industries/${industrySlug[ind.id] ?? ind.id}`}
              className="relative mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-white underline-offset-4 hover:text-champagne hover:underline"
            >
              AI lead automation for {ind.name.toLowerCase()} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepLabel({ n, text, time, icon }: { n: number; text: string; time: string; icon?: React.ReactNode }) {
  return (
    <p className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-dark-2">
      <span className="flex items-center gap-1.5">
        <span className="font-mono text-signal">0{n}</span> {icon} {text}
      </span>
      <span className="font-mono normal-case tracking-normal">{time}</span>
    </p>
  );
}
