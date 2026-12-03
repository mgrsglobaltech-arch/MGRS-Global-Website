"use client";

import { AnimatePresence, motion } from "motion/react";
import { Bell, Check, CheckCheck, FileText, CalendarCheck, PhoneCall, ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { Diamond } from "@/components/brand/Diamond";
import { Waveform } from "./PipelineHero";
import { cn, EASE } from "@/lib/utils";

export const storySteps = [
  { name: "Capture", title: "Lead lands in your CRM in seconds", text: "Someone fills in your Facebook or Instagram lead form. The lead appears in the CRM instantly — no spreadsheets, no copy-paste." },
  { name: "Call", title: "Your AI agent calls right away", text: "The AI voice agent rings the lead while they're still interested, speaking in your own cloned voice." },
  { name: "Qualify", title: "Answers become tags and a score", text: "Budget, timeline and interest are captured as tags, and the lead gets a score so your team knows who to call first." },
  { name: "Follow up", title: "WhatsApp does the follow-up", text: "The right message, brochure and booking link go out on WhatsApp — with reminders if they don't reply." },
  { name: "Close", title: "Your team gets sales-ready leads", text: "The lead moves to “Ready for sales call” on your dashboard and your team is notified to close." },
] as const;

/** The morphing product mock for each story step. */
export function StoryMock({ step }: { step: number }) {
  return (
    <div className="glass relative h-[440px] w-full overflow-hidden rounded-3xl p-5 sm:h-[460px] md:p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[12px] text-muted-dark-2">
          0{step + 1} / 05 · {storySteps[step].name}
        </span>
        <span className="illustrative">Illustrative</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
          transition={{ duration: 0.45, ease: EASE }}
          className="h-[calc(100%-36px)]"
        >
          {step === 0 && <Capture />}
          {step === 1 && <Call />}
          {step === 2 && <Qualify />}
          {step === 3 && <FollowUp />}
          {step === 4 && <Close />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Capture() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="rounded-2xl bg-white p-4 text-ink">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Instagram · Lead form</p>
        <div className="mt-3 space-y-2 text-[13px]">
          {[
            ["Full name", "Priya Sharma"],
            ["Phone", "+91 98xxx xxx21"],
            ["Looking for", "3 BHK in Kondapur"],
          ].map(([k, v], i) => (
            <motion.div
              key={k}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.12, ease: EASE }}
              className="flex justify-between rounded-lg border border-black/10 px-3 py-2"
            >
              <span className="text-muted">{k}</span>
              <span className="font-semibold">{v}</span>
            </motion.div>
          ))}
        </div>
      </div>
      <ArrowDown className="mx-auto size-5 text-signal" aria-hidden />
      <motion.div
        initial={{ opacity: 0, y: -16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.5, ease: EASE }}
        className="flex items-center gap-3 rounded-2xl border border-signal/40 bg-signal-soft p-4"
      >
        <span className="grid size-10 place-items-center rounded-full bg-ink-3 font-bold text-white">P</span>
        <span className="flex-1">
          <span className="block font-semibold text-white">Priya Sharma</span>
          <span className="block text-[13px] text-muted-dark-2">New lead · Instagram ad</span>
        </span>
        <span className="font-mono text-[12px] text-signal">4s ago</span>
      </motion.div>
    </div>
  );
}

const callLines = [
  { who: "AI", text: "Hi Priya, you enquired about our Kondapur project — is now a good time?" },
  { who: "Priya", text: "Yes, tell me." },
  { who: "AI", text: "Are you looking for a 2 BHK or a 3 BHK?" },
  { who: "Priya", text: "3 BHK, for my family." },
];

function Call() {
  const [shown, setShown] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(callLines.length);
    const t = setInterval(() => setShown((n) => Math.min(n + 1, callLines.length)), 900);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 rounded-2xl border border-line-dark bg-ink/60 p-4">
        <span className="grid size-11 place-items-center rounded-full bg-signal text-ink">
          <PhoneCall className="size-5" aria-hidden />
        </span>
        <span className="flex-1">
          <span className="block font-semibold text-white">Calling Priya Sharma</span>
          <span className="block font-mono text-[12px] text-muted-dark-2">AI agent · your voice · 00:0{shown + 2}</span>
        </span>
        <Waveform active bars={10} />
      </div>
      <div className="mt-4 flex-1 space-y-2.5 overflow-hidden font-mono text-[13px] leading-relaxed">
        {callLines.slice(0, shown).map((l, i) => (
          <motion.p key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={cn(l.who === "AI" ? "text-white" : "text-muted-dark-2")}>
            <span className={cn("mr-2 font-semibold", l.who === "AI" ? "text-signal" : "text-muted-dark")}>{l.who}:</span>
            {l.text}
          </motion.p>
        ))}
      </div>
    </div>
  );
}

function Qualify() {
  const tags = ["Budget ✓", "Timeline ✓", "Interested ✓"];
  return (
    <div className="flex h-full flex-col justify-center gap-6">
      <div className="flex flex-wrap gap-2">
        {tags.map((t, i) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 + i * 0.18, ease: EASE }}
            className="inline-flex items-center gap-1.5 rounded-full border border-signal/40 bg-signal-soft px-3.5 py-1.5 text-[14px] font-semibold text-white"
          >
            {t.replace(" ✓", "")} <Check className="size-4 text-signal" aria-hidden />
          </motion.span>
        ))}
      </div>
      <div className="space-y-2 rounded-2xl border border-line-dark bg-ink/60 p-4 text-[14px]">
        {[
          ["Budget", "~₹1.2 Cr"],
          ["Timeline", "2–3 months"],
          ["Interest", "3 BHK · site visit"],
          ["Best time", "Weekends"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between">
            <span className="text-muted-dark-2">{k}</span>
            <span className="font-semibold text-white">{v}</span>
          </div>
        ))}
      </div>
      <div>
        <div className="mb-2 flex justify-between text-[13px]">
          <span className="font-semibold text-white">Lead score</span>
          <span className="font-mono text-signal">92 / 100</span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-ink-3">
          <motion.div className="h-full rounded-full bg-signal" initial={{ width: "0%" }} animate={{ width: "92%" }} transition={{ delay: 0.5, duration: 1, ease: EASE }} />
        </div>
      </div>
    </div>
  );
}

function FollowUp() {
  const msgs = [
    { k: "text", body: "Hi Priya, thanks for your time! Here are the details for the Kondapur project." },
    { k: "file", body: "Floor-plans.pdf" },
    { k: "link", body: "Book your site visit" },
  ];
  return (
    <div className="flex h-full flex-col rounded-2xl bg-[#0b141a] p-4">
      <p className="mb-3 text-center text-[11px] text-white/50">Today</p>
      <div className="flex flex-col items-end gap-2">
        {msgs.map((m, i) => (
          <motion.div
            key={m.k}
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.45, ease: EASE }}
            style={{ transformOrigin: "right" }}
            className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-3 py-2 text-[13px] text-white"
          >
            {m.k === "text" && m.body}
            {m.k === "file" && (
              <span className="flex items-center gap-2 rounded-lg bg-black/20 px-2 py-2">
                <FileText className="size-5 text-white/80" aria-hidden /> {m.body}
              </span>
            )}
            {m.k === "link" && (
              <span className="flex items-center gap-2 font-semibold text-[#53bdeb]">
                <CalendarCheck className="size-4" aria-hidden /> {m.body}
              </span>
            )}
            <span className="mt-1 flex justify-end">
              <CheckCheck className="size-3.5 text-[#53bdeb]" aria-hidden />
            </span>
          </motion.div>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="mt-auto rounded-lg border border-white/10 px-3 py-2 text-[12px] text-white/60"
      >
        Rule: no reply in 24h → reminder with site-visit slots
      </motion.p>
    </div>
  );
}

function Close() {
  return (
    <div className="relative flex h-full flex-col gap-3">
      <div className="rounded-2xl border border-line-dark bg-ink/60">
        {[
          { n: "Priya Sharma", s: "Ready for sales call", hot: true },
          { n: "Rahul M.", s: "Qualified" },
          { n: "Ananya K.", s: "WhatsApp sent" },
        ].map((r, i) => (
          <motion.div
            key={r.n}
            layout
            initial={i === 0 ? { backgroundColor: "rgba(255,79,31,0)" } : false}
            animate={i === 0 ? { backgroundColor: "rgba(255,79,31,0.12)" } : undefined}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-center justify-between border-b border-line-dark px-4 py-3.5 last:border-0"
          >
            <span className="flex items-center gap-2 font-semibold text-white">
              {r.hot && <Diamond size={7} />} {r.n}
            </span>
            <span className={cn("rounded-full px-2.5 py-1 text-[12px] font-semibold", r.hot ? "bg-signal text-ink" : "bg-ink-3 text-muted-dark")}>{r.s}</span>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5, ease: EASE }}
        className="mt-auto flex items-start gap-3 rounded-2xl bg-white p-4 text-ink shadow-2xl"
      >
        <span className="grid size-9 flex-none place-items-center rounded-full bg-ink text-white">
          <Bell className="size-4" aria-hidden />
        </span>
        <span className="text-[14px] leading-snug">
          <span className="block font-bold">Hot lead ready</span>
          Priya Sharma (score 92) wants a site visit on Saturday. Assigned to your sales team.
        </span>
      </motion.div>
    </div>
  );
}
