"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, CheckCheck, FileText, PhoneCall, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow, Diamond } from "@/components/brand/Diamond";
import { Magnetic } from "@/components/motion/Magnetic";
import { HeroDiamond } from "@/components/three/HeroDiamond";
import { sampleLeads } from "@/content/demo-data";
import { site } from "@/content/site";
import { useReducedMotion } from "@/lib/hooks";
import { cn, EASE } from "@/lib/utils";

type Lead = (typeof sampleLeads)[number] & { id: number };

const STEP_MS = 1200; // 5 steps ≈ 6s loop

/** Hero — "The Lead Pipeline" (CLAUDE.md §6.1). */
export function PipelineHero() {
  return (
    <section className="noise relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36" aria-labelledby="hero-title">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
      <div aria-hidden className="glow absolute -right-40 top-0 h-[720px] w-[720px] md:right-0" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-10">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <Eyebrow>AI lead automation · Software · IT talent</Eyebrow>
          </motion.div>
          <motion.h1
            id="hero-title"
            className="h1 mt-6 !text-[clamp(42px,5.4vw,80px)]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
          >
            Every lead called, qualified and followed up
            <span className="text-signal"> — </span>automatically.
          </motion.h1>
          <motion.p
            className="lead mt-7 max-w-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
          >
            {site.supporting}
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            <Magnetic>
              <Button asChild size="lg">
                <Link href="/demo">
                  Book a demo <ArrowRight aria-hidden />
                </Link>
              </Button>
            </Magnetic>
            <Button asChild size="lg" variant="outline">
              <a href="#how-it-works">See how it works</a>
            </Button>
          </motion.div>
          <motion.p
            className="mt-8 text-[15px] text-muted-dark-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            <Link href="/services" className="group inline-flex items-center gap-2 hover:text-white">
              Also building software and teams for growing businesses
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </motion.p>
        </div>

        <div className="relative">
          <div aria-hidden className="pointer-events-none absolute -right-10 -top-16 hidden h-[560px] w-[460px] opacity-90 lg:block">
            <HeroDiamond />
          </div>
          <Pipeline />
        </div>
      </div>
    </section>
  );
}

function Pipeline() {
  const reduced = useReducedMotion();
  // One clock drives everything: step = tick % 5, each 5-step cycle is a new lead.
  const [tick, setTick] = useState(4);
  const [crm, setCrm] = useState<Lead[]>(() => sampleLeads.slice(1, 4).map((l, i) => ({ ...l, id: -i - 1 })));

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setTick((n) => n + 1), STEP_MS);
    return () => clearInterval(t);
  }, [reduced]);

  const step = tick % 5;
  const counter = Math.floor(tick / 5);
  const lead = sampleLeads[(counter * 5) % sampleLeads.length]; // stride 5 over 8 → no repeats within view
  const qualified = 27 + counter;

  // When a new lead lands (step 1), push it into the CRM column.
  useEffect(() => {
    if (step === 1) setCrm((list) => (list[0]?.id === counter ? list : [{ ...lead, id: counter }, ...list].slice(0, 4)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <div className="glass relative mx-auto w-full max-w-[540px] overflow-hidden rounded-3xl p-4 shadow-[0_40px_120px_-40px_rgb(255_79_31/0.35)] md:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-white">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-signal" />
          </span>
          Live lead pipeline
        </div>
        <span className="illustrative">Illustrative</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_1.1fr]">
        {/* CRM column */}
        <div className="rounded-2xl border border-line-dark bg-ink/60 p-3">
          <p className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-muted-dark-2">
            CRM · New <span className="font-mono tracking-normal">{crm.length}</span>
          </p>
          <ul className="space-y-2" aria-live="off">
            <AnimatePresence initial={false}>
              {crm.map((l, i) => (
                <motion.li
                  key={l.id}
                  layout
                  initial={{ opacity: 0, y: -24, scale: 0.96 }}
                  animate={{ opacity: i === 0 ? 1 : 0.7 - i * 0.12, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border px-3 py-2.5",
                    i === 0 ? "border-signal/40 bg-signal-soft" : "border-line-dark bg-ink-2",
                  )}
                >
                  <span className="grid size-8 flex-none place-items-center rounded-full bg-ink-3 text-[13px] font-bold text-white">
                    {l.name[0]}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-semibold text-white">{l.name}</span>
                    <span className="block truncate text-[12px] text-muted-dark-2">
                      {l.source} · {l.city}
                    </span>
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>

        {/* Activity column */}
        <div className="flex flex-col gap-3">
          <div className="relative h-[60px]">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key={`new-${counter}`}
                  initial={{ opacity: 0, y: -30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-0 flex items-center gap-3 rounded-xl border border-line-dark bg-white px-3 text-ink"
                >
                  <UserPlus className="size-4 flex-none" aria-hidden />
                  <span className="min-w-0 text-[13px] leading-tight">
                    <span className="block font-bold">New lead · {lead.source}</span>
                    <span className="block truncate text-muted">
                      {lead.name}, {lead.city}
                    </span>
                  </span>
                </motion.div>
              )}
              {step !== 0 && (
                <motion.div
                  key="synced"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center gap-2 rounded-xl border border-dashed border-line-dark px-3 text-[13px] text-muted-dark-2"
                >
                  <Check className="size-4 text-signal" aria-hidden /> Synced to CRM in seconds
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* AI call pill */}
          <div
            className={cn(
              "flex items-center gap-3 rounded-full border px-3 py-2.5 transition-colors duration-500",
              step >= 2 ? "border-signal/50 bg-signal-soft" : "border-line-dark bg-ink-2",
            )}
          >
            <span className={cn("grid size-8 flex-none place-items-center rounded-full", step >= 1 ? "bg-signal text-ink" : "bg-ink-3 text-muted-dark-2")}>
              <PhoneCall className="size-4" aria-hidden />
            </span>
            <span className="min-w-0 flex-1 text-[13px] font-semibold text-white">
              {step < 1 ? "AI agent · waiting" : step === 1 ? `Calling ${lead.name}…` : (
                <span className="inline-flex items-center gap-1.5">
                  Qualified <Check className="size-4 text-signal" aria-hidden />
                </span>
              )}
            </span>
            <Waveform active={step === 1 || step === 2} />
          </div>

          {/* WhatsApp bubble */}
          <div className="relative min-h-[76px]">
            <AnimatePresence>
              {step >= 3 && (
                <motion.div
                  key={`wa-${counter}`}
                  initial={{ opacity: 0, scale: 0.85, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  style={{ transformOrigin: "top right" }}
                  className="ml-auto max-w-[95%] rounded-2xl rounded-tr-sm bg-[#1f3b2d] px-3 py-2 text-[13px] leading-snug text-white"
                >
                  Hi {lead.name}, here&apos;s the brochure you asked for
                  <span className="mt-1.5 flex items-center gap-2 rounded-lg bg-black/20 px-2 py-1.5 text-[12px]">
                    <FileText className="size-4 text-white/70" aria-hidden /> Brochure.pdf
                  </span>
                  <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/60">
                    WhatsApp · now <CheckCheck className="size-3 text-whatsapp" aria-hidden />
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Counter */}
          <div className="mt-auto flex items-end justify-between rounded-2xl border border-line-dark bg-ink/60 px-4 py-3">
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-dark-2">Qualified today</span>
            <span className="flex items-center gap-2 font-mono text-3xl font-medium text-white tabular-nums">
              <Diamond size={8} />
              <AnimatePresence mode="popLayout">
                <motion.span key={qualified} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
                  {qualified}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
        </div>
      </div>

      {/* Step rail */}
      <ol className="mt-4 grid grid-cols-5 gap-1.5" aria-label="Pipeline steps">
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

export function Waveform({ active, bars = 12, className }: { active: boolean; bars?: number; className?: string }) {
  return (
    <span className={cn("flex h-6 items-center gap-[3px]", className)} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={cn("w-[3px] origin-center rounded-full bg-signal", active ? "animate-wave" : "opacity-40")}
          style={{
            height: `${30 + ((i * 37) % 70)}%`,
            animationDelay: `${(i % 6) * 0.09}s`,
            transform: active ? undefined : "scaleY(0.3)",
          }}
        />
      ))}
    </span>
  );
}
