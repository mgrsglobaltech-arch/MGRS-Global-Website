"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Camera, Check, CheckCheck, LayoutDashboard, Megaphone, MessageCircle, PhoneCall, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Diamond } from "@/components/brand/Diamond";
import { Magnetic } from "@/components/motion/Magnetic";
import { AiCore } from "@/components/visual/AiCore";
import { Scramble } from "@/components/motion/Scramble";
import { Waveform } from "./Waveform";
import { sampleLeads } from "@/content/demo-data";
import { useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const STEP_MS = 1300; // 5 steps ≈ 6.5s loop

/** Home hero — centred headline over the "lead engine" (CLAUDE.md §6.1). */
export function LeadEngineHero() {
  return (
    <section className="noise relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44" aria-labelledby="hero-title">
      {/* Light: faint column grid + a single orange beam from the top right */}
      <div aria-hidden className="bg-columns absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div aria-hidden className="beam pointer-events-none absolute -right-[10%] -top-[8%] h-[420px] w-[70%] md:-top-[14%]" />
      <div aria-hidden className="glow absolute left-1/2 top-[52%] h-[620px] w-[980px] -translate-x-1/2" />

      <div className="container-x relative text-center">
        <div className="rise flex justify-center">
          <span className="pill">
            <Diamond size={6} />
            <Scramble text="AI lead automation · Software · IT talent" />
          </span>
        </div>
        <h1 id="hero-title" className="h1 mx-auto mt-7 max-w-[15ch] !text-[clamp(40px,6.6vw,96px)]">
          <HeroWords />
        </h1>
        <p className="lead mx-auto mt-7 max-w-xl">Your ads bring the leads. Our AI voice agent calls them in your voice — in Telugu, Hindi or English.</p>
        <div className="rise mt-10 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "160ms" }}>
          <Magnetic>
            <Button asChild size="lg">
              <Link prefetch={false} href="/demo">
                Book a demo <ArrowRight aria-hidden />
              </Link>
            </Button>
          </Magnetic>
          <Button asChild size="lg" variant="outline">
            <a href="#how-it-works">See how it works</a>
          </Button>
        </div>
        <p className="rise mt-6 text-[15px] text-muted-dark-2" style={{ animationDelay: "220ms" }}>
          <Link href="/services" className="group inline-flex items-center gap-2 hover:text-white">
            Software &amp; IT teams, too
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </p>
      </div>

      <div className="container-x relative mt-14 md:mt-20">
        <LeadEngine />
      </div>
    </section>
  );
}

/** Headline words rise in one after another (each carries its own white→grey fill). */
function HeroWords() {
  const parts = ["Every", "lead", "called,", "qualified", "and", "followed", "up", "—", "automatically."];
  return (
    <>
      {parts.map((w, i) => (
        <span key={i}>
          <span
            className={cn(
              "word-in",
              w === "—" ? "text-signal" : "bg-gradient-to-b from-white from-30% to-[#A39E94] bg-clip-text text-transparent",
            )}
            style={{ animationDelay: `${120 + i * 70}ms` }}
          >
            {w}
          </span>
          {i < parts.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

/* ───────────────────────── Lead engine ───────────────────────── */

type Out = { key: string; label: string; icon: React.ElementType };
const OUTPUTS: Out[] = [
  { key: "call", label: "AI voice call", icon: PhoneCall },
  { key: "wa", label: "WhatsApp follow-up", icon: MessageCircle },
  { key: "crm", label: "Your CRM", icon: Users },
  { key: "dash", label: "Dashboard", icon: LayoutDashboard },
];
const INPUTS = [
  { label: "Facebook lead ads", icon: Megaphone },
  { label: "Instagram lead ads", icon: Camera },
];

// Desktop geometry, in a 1120 × 440 box. The chip sits in the middle.
const W = 1120;
const H = 440;
const IN_Y = [150, 290];
const OUT_Y = [62, 170, 278, 386];
const inPath = (i: number) => {
  const y = IN_Y[i];
  const py = [205, 235][i];
  const d = Math.abs(py - y);
  return `M236 ${y} H300 L${300 + d} ${py} H485`;
};
const outPath = (i: number) => {
  const py = [175, 205, 235, 265][i];
  const y = OUT_Y[i];
  const d = Math.abs(py - y);
  return `M635 ${py} H690 L${690 + d} ${y} H868`;
};

function useEngine() {
  const reduced = useReducedMotion();
  // Server render and reduced motion show the "complete" state (step 4) so nothing is empty.
  const [tick, setTick] = useState(4);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setTick((n) => n + 1), STEP_MS);
    return () => clearInterval(t);
  }, [reduced]);
  const step = tick % 5;
  const cycle = Math.floor(tick / 5);
  const lead = sampleLeads[(cycle * 3) % sampleLeads.length];
  return { step, cycle, lead, qualified: 27 + cycle, animate: !reduced && tick > 4 };
}

function LeadEngine() {
  const { step, cycle, lead, qualified, animate } = useEngine();
  const inIdx = lead.source.startsWith("Facebook") ? 0 : 1;
  const outActive = step - 1; // step 1 → call, 2 → WhatsApp, 3 → CRM, 4 → dashboard

  const status = (key: string): React.ReactNode => {
    switch (key) {
      case "call":
        return step === 1 ? (
          <span className="flex items-center gap-2">Calling {lead.name}… <Waveform active bars={8} className="h-4" /></span>
        ) : (
          <span className="flex items-center gap-1.5">Qualified <Check className="size-3.5 text-signal" aria-hidden /> budget · timeline</span>
        );
      case "wa":
        return step >= 2 || step === 0 ? (
          <span className="flex items-center gap-1.5 truncate">“Hi {lead.name}, here&apos;s the brochure” <CheckCheck className="size-3.5 flex-none text-whatsapp" aria-hidden /></span>
        ) : (
          "Waiting for call outcome"
        );
      case "crm":
        return step >= 3 || step === 0 ? `${lead.name} → Ready for sales call` : "Syncing…";
      default:
        return (
          <span className="flex items-baseline gap-2">
            Qualified today
            <span key={qualified} className="anim-tick inline-block font-mono text-[15px] font-semibold text-white">{qualified}</span>
          </span>
        );
    }
  };

  return (
    <div className="relative mx-auto max-w-[1120px]">
      <div className="mb-3 flex items-center justify-between px-1 text-left">
        <p className="flex items-center gap-2 text-[13px] font-semibold text-white">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-signal" />
          </span>
          Live lead engine
        </p>
        <span className="illustrative">Illustrative</span>
      </div>

      {/* Desktop: circuit board */}
      <div className="engine-board relative hidden aspect-[1120/440] lg:block">
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden>
          <defs>
            <linearGradient id="pulse-g" x1="0" x2="1">
              <stop offset="0" stopColor="#FF4F1F" stopOpacity="0" />
              <stop offset="0.7" stopColor="#FF4F1F" />
              <stop offset="1" stopColor="#FFD2C2" />
            </linearGradient>
          </defs>
          {INPUTS.map((_, i) => (
            <path key={i} d={inPath(i)} className="trace" />
          ))}
          {OUTPUTS.map((_, i) => (
            <path key={i} d={outPath(i)} className="trace" />
          ))}
          {/* Pulses: re-keyed every step so the CSS animation restarts */}
          {animate && step === 0 && <path key={`in-${cycle}`} d={inPath(inIdx)} className="pulse" pathLength={100} />}
          {animate && outActive >= 0 && <path key={`out-${cycle}-${outActive}`} d={outPath(outActive)} className="pulse" pathLength={100} />}
          {/* Solder points */}
          {[...IN_Y.map((y) => [236, y]), ...OUT_Y.map((y) => [868, y])].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={3} fill="#2B2722" />
          ))}
        </svg>

        {/* Inputs */}
        {INPUTS.map((t, i) => {
          const on = step === 0 && inIdx === i;
          return (
            <div
              key={t.label}
              className={cn("engine-tile absolute w-[19%]", on && "is-on")}
              style={{ left: `${(28 / W) * 100}%`, top: `${((IN_Y[i] - 34) / H) * 100}%` }}
            >
              <span className="engine-icon"><t.icon className="size-5" aria-hidden /></span>
              <span className="min-w-0 text-left">
                <span className="block text-[13px] font-semibold text-white">{t.label}</span>
                <span className="block truncate text-[12px] text-muted-dark-2">
                  {on || (step !== 0 && inIdx === i) ? `${lead.name}, ${lead.city}` : "Listening"}
                </span>
              </span>
            </div>
          );
        })}

        {/* Chip */}
        <div
          className={cn("engine-chip absolute grid place-items-center", step >= 1 && "is-on")}
          style={{ left: `${(485 / W) * 100}%`, top: `${(145 / H) * 100}%`, width: `${(150 / W) * 100}%`, aspectRatio: "1" }}
        >
          <span aria-hidden className="chip-pins" />
          <div className="relative size-[86%]">
            <AiCore active={step >= 1} />
          </div>
          <span className="absolute -bottom-7 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-dark-2">mgrs ai agent</span>
        </div>

        {/* Outputs */}
        {OUTPUTS.map((t, i) => (
          <div
            key={t.key}
            className={cn("engine-tile absolute w-[21.6%]", outActive === i && "is-on")}
            style={{ left: `${(868 / W) * 100}%`, top: `${((OUT_Y[i] - 36) / H) * 100}%` }}
          >
            <span className="engine-icon"><t.icon className="size-5" aria-hidden /></span>
            <span className="min-w-0 flex-1 text-left">
              <span className="block text-[13px] font-semibold text-white">{t.label}</span>
              <span className="block truncate text-[12px] text-muted-dark-2">{status(t.key)}</span>
            </span>
          </div>
        ))}
      </div>

      {/* Mobile / tablet: vertical flow */}
      <div className="lg:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          {INPUTS.map((t, i) => {
            const on = step === 0 && inIdx === i;
            return (
              <div key={t.label} className={cn("engine-tile", on && "is-on")}>
                <span className="engine-icon"><t.icon className="size-4" aria-hidden /></span>
                <span className="min-w-0 text-left">
                  <span className="block truncate text-[12px] font-semibold text-white">{t.label}</span>
                  <span className="block truncate text-[11px] text-muted-dark-2">{inIdx === i ? `${lead.name}, ${lead.city}` : "Listening"}</span>
                </span>
              </div>
            );
          })}
        </div>
        <div className={cn("v-trace mx-auto h-10", animate && step === 0 && "is-on")} key={`vin-${cycle}`} aria-hidden />
        <div className={cn("engine-chip mx-auto grid size-28 place-items-center", step >= 1 && "is-on")}>
          <span aria-hidden className="chip-pins" />
          <div className="relative size-[86%]">
            <AiCore active={step >= 1} />
          </div>
        </div>
        <div className={cn("v-trace mx-auto h-10", animate && step >= 1 && "is-on")} key={`vout-${cycle}-${step >= 1}`} aria-hidden />
        <div className="grid gap-2.5 sm:grid-cols-2">
          {OUTPUTS.map((t, i) => (
            <div key={t.key} className={cn("engine-tile", outActive === i && "is-on")}>
              <span className="engine-icon"><t.icon className="size-4" aria-hidden /></span>
              <span className="min-w-0 flex-1 text-left">
                <span className="block text-[13px] font-semibold text-white">{t.label}</span>
                <span className="block truncate text-[12px] text-muted-dark-2">{status(t.key)}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Step rail */}
      <ol className="mx-auto mt-10 grid max-w-xl grid-cols-5 gap-1.5 text-left" aria-label="Pipeline steps">
        {["Capture", "Call", "Qualify", "Follow up", "Track"].map((s, i) => (
          <li key={s} className="space-y-1.5">
            <span className={cn("block h-1 rounded-full transition-colors duration-500", i <= step ? "bg-signal" : "bg-ink-3")} />
            <span className={cn("block text-[11px] font-semibold", i === step ? "text-white" : "text-muted-dark-2")}>{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
