"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, Check } from "lucide-react";
import { Eyebrow, Diamond } from "@/components/brand/Diamond";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { addOns, formatINR, plans } from "@/content/pricing";
import { cn, EASE } from "@/lib/utils";

/** Pricing plan cards with monthly/annual toggle (CLAUDE.md §6.9). Values from /content/pricing.ts. */
export function PricingCards({ showHeading = true, showCompareLink = true }: { showHeading?: boolean; showCompareLink?: boolean }) {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" aria-labelledby={showHeading ? "pricing-title" : undefined} aria-label={showHeading ? undefined : "Plans"} className={cn("scroll-mt-20", showHeading && "section border-t border-line-dark")}>
      <div className="container-x">
        {showHeading && (
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow className="justify-center">Pricing</Eyebrow>
            <h2 id="pricing-title" className="h2 mt-5">
              Simple plans. Built around your lead volume.
            </h2>
          </Reveal>
        )}

        <div className="mt-10 flex items-center justify-center gap-3 text-[15px] font-semibold">
          <span className={annual ? "text-muted-dark-2" : "text-white"} id="bill-monthly">Monthly</span>
          <Switch checked={annual} onCheckedChange={setAnnual} aria-label="Bill annually" />
          <span className={annual ? "text-white" : "text-muted-dark-2"}>Annual</span>
        </div>

        <div className="mt-10 grid gap-3 lg:grid-cols-3">
          {plans.map((p, i) => {
            const price = annual ? p.annualPerMonth : p.monthly;
            return (
              <Reveal key={p.id} delay={i * 0.08} className="h-full">
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-[20px] border p-7 md:p-8",
                    p.popular ? "border-signal bg-ink-2 shadow-[0_30px_100px_-30px_rgb(255_79_31/0.45)] lg:-my-3 lg:py-11" : "border-line-dark bg-ink-2",
                  )}
                >
                  {p.popular && (
                    <span className="absolute -top-3.5 left-7 inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-ink">
                      <Diamond size={6} color="var(--color-ink)" /> Most popular
                    </span>
                  )}
                  <h3 className="text-xl font-extrabold text-white">{p.name}</h3>
                  <p className="mt-2 min-h-12 text-[15px] text-muted-dark-2">{p.blurb}</p>

                  <div className="mt-6 flex h-16 items-end gap-2 overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <m.span
                        key={`${p.id}-${annual}`}
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -30, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="font-extrabold tracking-tight text-white"
                        style={{ fontSize: price === null ? 36 : 48, lineHeight: 1 }}
                      >
                        {price === null ? "₹ TBC" : formatINR(price)}
                      </m.span>
                    </AnimatePresence>
                    <span className="pb-1 text-[14px] text-muted-dark-2">/ month{annual && ", billed yearly"}</span>
                  </div>
                  <p className="mt-2 text-[14px] text-muted-dark-2">
                    Setup fee: {p.setupFee === null ? "[TBC]" : formatINR(p.setupFee)}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-line-dark pt-7 text-[15px]">
                    {[p.leads, p.whatsapp, ...p.features].map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check className="mt-0.5 size-4 flex-none text-signal" aria-hidden />
                        <span className="text-muted-dark">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    <Button asChild size="lg" variant={p.popular ? "primary" : "outline"} className="w-full">
                      <Link href={`/demo?plan=${encodeURIComponent(p.name)}`}>Book a demo</Link>
                    </Button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-line-dark p-5 text-[15px] md:flex-row">
          <p className="text-muted-dark">
            <span className="font-semibold text-white">Add-ons: </span>
            {addOns.map((a, i) => (
              <span key={a.name}>
                {i > 0 && " · "}
                <Link href={a.href} className="underline-offset-4 hover:text-white hover:underline">{a.name}</Link>
              </span>
            ))}
          </p>
          {showCompareLink && (
            <Link href="/pricing#compare" className="group inline-flex items-center gap-2 font-semibold text-white">
              Compare all features <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          )}
        </div>
        <p className="illustrative mt-4 text-center">Plan names, prices and limits are placeholders [TBC]</p>
      </div>
    </section>
  );
}
