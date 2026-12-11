"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { MessageSquareText, PhoneCall } from "lucide-react";
import { Eyebrow } from "@/components/brand/Diamond";
import { Reveal } from "@/components/motion/Reveal";
import { industries } from "@/content/industries";
import { cn, EASE } from "@/lib/utils";

/** Who it's for (CLAUDE.md §6.8). [TBC — confirm target industries] */
export function Industries() {
  const [active, setActive] = useState<string>(industries[0].id);
  const ind = industries.find((i) => i.id === active) ?? industries[0];

  return (
    <section aria-labelledby="ind-title" className="section border-t border-line-dark">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <Eyebrow>Who it&apos;s for</Eyebrow>
          <h2 id="ind-title" className="h2 mt-5">
            Built for businesses that run on enquiries.
          </h2>
          <p className="lead mt-5">If you run Meta lead ads, the agent asks your questions and sends your follow-ups. A few examples:</p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Industries"
          className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
        >
          {industries.map((i) => (
            <button
              key={i.id}
              role="tab"
              id={`ind-tab-${i.id}`}
              aria-selected={active === i.id}
              aria-controls="ind-panel"
              onClick={() => setActive(i.id)}
              className={cn(
                "flex-none rounded-full border px-5 py-2.5 text-[15px] font-semibold transition-colors",
                active === i.id ? "border-signal bg-signal text-ink" : "border-line-dark text-muted-dark hover:border-muted-dark-2 hover:text-white",
              )}
            >
              {i.name}
            </button>
          ))}
        </div>

        <div id="ind-panel" role="tabpanel" aria-labelledby={`ind-tab-${ind.id}`} className="mt-6 grid gap-3 md:grid-cols-2">
          <AnimatePresence mode="wait">
            <m.div
              key={ind.id + "q"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="card p-6 md:p-8"
            >
              <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-muted-dark-2">
                <PhoneCall className="size-4 text-champagne" aria-hidden /> The AI asks
              </p>
              <p className="mt-4 text-xl font-semibold leading-snug text-white md:text-2xl">“{ind.question}”</p>
            </m.div>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <m.div
              key={ind.id + "f"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, delay: 0.08, ease: EASE }}
              className="card p-6 md:p-8"
            >
              <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-muted-dark-2">
                <MessageSquareText className="size-4 text-whatsapp" aria-hidden /> Then sends on WhatsApp
              </p>
              <p className="mt-4 text-xl leading-snug text-muted-dark md:text-2xl">“{ind.followUp}”</p>
            </m.div>
          </AnimatePresence>
        </div>
        <p className="illustrative mt-4">Sample scripts · Illustrative</p>
      </div>
    </section>
  );
}
