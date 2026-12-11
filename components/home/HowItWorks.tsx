"use client";

import { useState } from "react";
import { Check, CheckCheck, FileText, PhoneCall, UserPlus } from "lucide-react";
import { Waveform } from "@/components/sections/Waveform";
import { Diamond } from "@/components/brand/Diamond";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: "capture",
    tab: "Capture",
    title: "Leads land in seconds.",
    line: "Every Meta lead-form fill flows straight into your CRM.",
    chips: ["Facebook lead ads", "Instagram lead ads", "Instant sync"],
  },
  {
    id: "call",
    tab: "Call",
    title: "Called in your voice.",
    line: "The AI agent rings each lead and asks your qualifying questions.",
    chips: ["Your cloned voice", "Budget", "Timeline", "Best time to talk"],
  },
  {
    id: "follow",
    tab: "Follow up",
    title: "Followed up on WhatsApp.",
    line: "Brochures, reminders and booking links — sent automatically.",
    chips: ["Brochures", "Reminders", "Booking links"],
  },
  {
    id: "track",
    tab: "Track",
    title: "Tracked on one dashboard.",
    line: "See exactly who's qualified and ready for a sales call.",
    chips: ["Calls", "Outcomes", "Qualified leads", "Conversions"],
  },
] as const;

type StepId = (typeof steps)[number]["id"];

/** Light panel: tabbed "how it works" with one visual and one line per step. */
export function HowItWorks() {
  const [active, setActive] = useState<StepId>("capture");
  const step = steps.find((s) => s.id === active)!;

  return (
    <section id="how-it-works" aria-labelledby="hiw-title" className="light-panel scroll-mt-24 py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <div role="tablist" aria-label="How it works" className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-ink p-1">
            {steps.map((s) => (
              <button
                key={s.id}
                role="tab"
                id={`hiw-tab-${s.id}`}
                aria-selected={active === s.id}
                aria-controls="hiw-panel"
                onClick={() => setActive(s.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-[13px] font-semibold transition-colors",
                  active === s.id ? "bg-white text-ink" : "text-muted-dark-2 hover:text-white",
                )}
              >
                {s.tab}
              </button>
            ))}
          </div>
          <h2 id="hiw-title" className="h2 mt-8 max-w-3xl">
            From ad click to customer.
          </h2>
        </div>

        <div
          id="hiw-panel"
          role="tabpanel"
          aria-labelledby={`hiw-tab-${step.id}`}
          className="mx-auto mt-12 grid max-w-5xl gap-4 rounded-[28px] bg-white p-3 shadow-[0_30px_80px_-40px_rgb(10_10_11/0.35)] md:grid-cols-[0.9fr_1.1fr] md:p-4"
        >
          <StepVisual id={step.id} />
          <div key={step.id} className="anim-fade flex flex-col justify-center gap-5 p-4 md:p-8">
            <h3 className="text-[clamp(26px,3vw,38px)] font-extrabold leading-tight tracking-[-0.03em]">{step.title}</h3>
            <p className="text-[17px] leading-relaxed text-muted">{step.line}</p>
            <ul className="flex flex-wrap gap-2">
              {step.chips.map((c) => (
                <li key={c} className="chip">
                  <Diamond size={6} /> {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepVisual({ id }: { id: StepId }) {
  return (
    <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[22px] bg-ink p-6 md:aspect-auto md:min-h-[360px]">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_10%,rgb(232_68_26/0.28),transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_10%_100%,rgb(201_169_110/0.16),transparent_70%)]" />
      <span className="illustrative absolute left-4 top-4 !text-white/70">Illustrative</span>
      <div key={id} className="anim-bubble relative w-full max-w-[300px]">
        {id === "capture" && (
          <div className="space-y-2.5">
            {[
              ["Priya", "Instagram ad · Hyderabad"],
              ["Rahul", "Facebook ad · Bengaluru"],
            ].map(([n, s], i) => (
              <div key={n} className={cn("flex items-center gap-3 rounded-2xl border px-3 py-3", i === 0 ? "border-signal/50 bg-signal-soft" : "border-line-dark bg-ink-2 opacity-70")}>
                <span className="grid size-9 place-items-center rounded-full bg-ink-3 font-bold text-white">{n[0]}</span>
                <span className="text-left">
                  <span className="block text-[14px] font-semibold text-white">{n}</span>
                  <span className="block text-[12px] text-muted-dark-2">{s}</span>
                </span>
                {i === 0 && <UserPlus className="ml-auto size-4 text-signal" aria-hidden />}
              </div>
            ))}
          </div>
        )}
        {id === "call" && (
          <div className="rounded-3xl border border-line-dark bg-ink-2 p-5 text-left">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-signal text-ink">
                <PhoneCall className="size-4" aria-hidden />
              </span>
              <span>
                <span className="block text-[14px] font-semibold text-white">Calling Priya…</span>
                <span className="block font-mono text-[12px] text-muted-dark-2">00:42</span>
              </span>
            </div>
            <Waveform active bars={22} className="mt-5 h-10 w-full justify-between" />
            <p className="mt-4 flex items-center gap-1.5 text-[13px] text-white">
              <Check className="size-4 text-champagne" aria-hidden /> Budget · Timeline · Interested
            </p>
          </div>
        )}
        {id === "follow" && (
          <div className="space-y-2 text-left text-[14px] leading-snug text-white">
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-3 py-2">Hi Priya, here&apos;s the brochure you asked for.</p>
            <p className="ml-auto flex w-fit items-center gap-2 rounded-2xl rounded-tr-sm bg-[#005c4b] px-3 py-2">
              <FileText className="size-4" aria-hidden /> Brochure.pdf
            </p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-[#1f2c34] px-3 py-2">Can we visit on Saturday?</p>
            <p className="ml-auto flex w-fit items-center gap-1 rounded-2xl rounded-tr-sm bg-[#005c4b] px-3 py-2">
              Booked — Sat, 11 AM <CheckCheck className="size-4 text-[#53bdeb]" aria-hidden />
            </p>
          </div>
        )}
        {id === "track" && (
          <div className="rounded-3xl border border-line-dark bg-ink-2 p-5 text-left">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-dark-2">Qualified this week</p>
            <p className="mt-1 font-mono text-4xl text-white">48</p>
            <div className="mt-5 flex h-24 items-end gap-2" aria-hidden>
              {[30, 45, 38, 60, 52, 75, 90].map((h, i) => (
                <span key={i} className={cn("flex-1 rounded-t-md", i === 6 ? "bg-signal" : "bg-ink-3")} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
