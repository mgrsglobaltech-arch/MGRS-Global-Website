"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { CheckCheck, FileText, CalendarCheck, Zap, RotateCcw, ChevronLeft, Phone } from "lucide-react";
import { Eyebrow } from "@/components/brand/Diamond";
import { Reveal } from "@/components/motion/Reveal";
import { cn, EASE } from "@/lib/utils";

type Msg = { id: number; from: "biz" | "lead"; kind?: "text" | "file" | "link"; text: string };

const rules = [
  { id: "welcome", when: "Lead qualified on AI call", then: "Send welcome message + brochure" },
  { id: "details", when: "Lead asks for details", then: "Send brochure PDF and highlights" },
  { id: "callback", when: "Lead asks to be called later", then: "Schedule AI call-back at that time" },
  { id: "price", when: "Lead asks about price", then: "Send price sheet + booking link" },
  { id: "noreply", when: "If no answer", then: "WhatsApp in 2 min, reminder after 24h" },
] as const;

type RuleId = (typeof rules)[number]["id"];

const chips: { label: string; rule: RuleId; replies: Omit<Msg, "id" | "from">[] }[] = [
  {
    label: "Send me details",
    rule: "details",
    replies: [
      { text: "Of course! Here's everything about Skyline Kondapur — 2 & 3 BHK, ready by 2027." },
      { kind: "file", text: "Skyline-Kondapur-brochure.pdf" },
    ],
  },
  {
    label: "Call me tomorrow",
    rule: "callback",
    replies: [{ text: "No problem, Priya. We'll call you tomorrow at 11 AM — reply with a different time if that doesn't suit you." }],
  },
  {
    label: "What's the price?",
    rule: "price",
    replies: [
      { text: "3 BHK units start from ₹1.15 Cr (sample pricing). Here's the full price sheet." },
      { kind: "file", text: "Price-sheet.pdf" },
      { kind: "link", text: "Book a site visit" },
    ],
  },
];

const initial: Msg[] = [
  { id: 1, from: "biz", text: "Hi Priya, thanks for speaking with us just now! As promised, here are the Kondapur project details." },
  { id: 2, from: "biz", kind: "file", text: "Floor-plans.pdf" },
];

/** WhatsApp follow-up simulator (CLAUDE.md §6.4). Generic chat styling — no WhatsApp branding. */
export function WhatsAppSim() {
  const [msgs, setMsgs] = useState<Msg[]>(initial);
  const [typing, setTyping] = useState(false);
  const [active, setActive] = useState<RuleId>("welcome");
  const [used, setUsed] = useState<string[]>([]);
  const nextId = useRef(10);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const send = (chip: (typeof chips)[number]) => {
    if (typing) return;
    setUsed((u) => [...u, chip.label]);
    setMsgs((m) => [...m, { id: nextId.current++, from: "lead", text: chip.label }]);
    setActive(chip.rule);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let delay = reduced ? 50 : 500;
    chip.replies.forEach((r, i) => {
      timers.current.push(setTimeout(() => setTyping(true), delay));
      delay += reduced ? 50 : 900 + r.text.length * 6;
      timers.current.push(
        setTimeout(() => {
          setTyping(i < chip.replies.length - 1);
          setMsgs((m) => [...m, { id: nextId.current++, from: "biz", ...r }]);
        }, delay),
      );
      delay += reduced ? 20 : 250;
    });
  };

  const restart = () => {
    timers.current.forEach(clearTimeout);
    setTyping(false);
    setMsgs(initial);
    setUsed([]);
    setActive("welcome");
  };

  const available = chips.filter((c) => !used.includes(c.label));

  return (
    <section id="whatsapp" aria-labelledby="wa-title" className="section relative scroll-mt-20 border-t border-line-dark">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <Eyebrow>WhatsApp follow-up</Eyebrow>
            <h2 id="wa-title" className="h2 mt-5">
              The follow-up your team never has time for.
            </h2>
            <p className="lead mt-5 max-w-lg">
              After every call, WhatsApp automation sends the right message at the right moment. Tap a reply to see how it responds.
            </p>

            <div className="mt-10 space-y-2" aria-label="Automation rules">
              <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.16em] text-muted-dark-2">Automation rules</p>
              {rules.map((r) => (
                <div
                  key={r.id}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border px-4 py-3 transition-all duration-500",
                    active === r.id ? "border-signal/50 bg-signal-soft" : "border-line-dark bg-ink-2/60",
                  )}
                >
                  <Zap className={cn("mt-0.5 size-4 flex-none transition-colors", active === r.id ? "text-signal" : "text-muted-dark-2")} aria-hidden />
                  <p className="text-[15px] leading-snug">
                    <span className="font-semibold text-white">{r.when}</span>
                    <span className="text-muted-dark-2"> → {r.then}</span>
                  </p>
                  {active === r.id && <span className="ml-auto flex-none font-mono text-[11px] uppercase text-signal">Triggered</span>}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="theme-dark mx-auto w-full max-w-[400px] overflow-hidden rounded-[36px] border border-line-dark bg-[#0b141a] shadow-[0_40px_120px_-40px_rgb(255_79_31/0.3)]">
              <div className="flex items-center gap-3 bg-[#1f2c34] px-4 py-3">
                <ChevronLeft className="size-5 text-white/70" aria-hidden />
                <span className="grid size-9 place-items-center rounded-full bg-signal text-[14px] font-extrabold text-ink">S</span>
                <span className="flex-1 leading-tight">
                  <span className="block text-[15px] font-semibold text-white">Skyline Homes</span>
                  <span className="block text-[12px] text-white/60">{typing ? "typing…" : "Business account"}</span>
                </span>
                <Phone className="size-4 text-white/70" aria-hidden />
              </div>

              <div ref={scroller} data-lenis-prevent className="h-[380px] space-y-2 overflow-y-auto px-3 py-4" aria-live="polite" aria-label="Sample chat">
                <p className="mx-auto w-fit rounded-md bg-[#1f2c34] px-2 py-1 text-[11px] text-white/60">Today · Illustrative</p>
                <AnimatePresence initial={false}>
                  {msgs.map((msg) => (
                    <m.div
                      key={msg.id}
                      layout
                      initial={{ opacity: 0, y: 10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      style={{ transformOrigin: msg.from === "lead" ? "right" : "left" }}
                      className={cn(
                        "w-fit max-w-[82%] rounded-xl px-3 py-2 text-[14px] leading-snug text-white",
                        msg.from === "lead" ? "ml-auto rounded-tr-sm bg-[#005c4b]" : "rounded-tl-sm bg-[#1f2c34]",
                      )}
                    >
                      {(!msg.kind || msg.kind === "text") && msg.text}
                      {msg.kind === "file" && (
                        <span className="flex items-center gap-2 rounded-lg bg-black/25 px-2.5 py-2">
                          <FileText className="size-5 text-champagne" aria-hidden /> {msg.text}
                        </span>
                      )}
                      {msg.kind === "link" && (
                        <span className="flex items-center gap-2 font-semibold text-[#53bdeb]">
                          <CalendarCheck className="size-4" aria-hidden /> {msg.text}
                        </span>
                      )}
                      <span className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-white/50">
                        now {msg.from === "lead" && <CheckCheck className="size-3.5 text-[#53bdeb]" aria-hidden />}
                      </span>
                    </m.div>
                  ))}
                  {typing && (
                    <m.div
                      key="typing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex w-fit gap-1 rounded-xl rounded-tl-sm bg-[#1f2c34] px-3 py-3"
                      aria-label="Typing"
                    >
                      {[0, 1, 2].map((i) => (
                        <span key={i} className="size-1.5 rounded-full bg-white/70" style={{ animation: `typing 1.2s ${i * 0.15}s infinite` }} />
                      ))}
                    </m.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="border-t border-white/5 bg-[#0b141a] p-3">
                <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">Reply as the lead</p>
                <div className="flex flex-wrap gap-2">
                  {available.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      onClick={() => send(c)}
                      disabled={typing}
                      className="rounded-full border border-whatsapp/50 px-3.5 py-2 text-[13px] font-semibold text-whatsapp transition-colors hover:bg-whatsapp/10 disabled:opacity-40"
                    >
                      {c.label}
                    </button>
                  ))}
                  {available.length === 0 && (
                    <button
                      type="button"
                      onClick={restart}
                      disabled={typing}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-2 text-[13px] font-semibold text-white"
                    >
                      <RotateCcw className="size-3.5" aria-hidden /> Start over
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
