"use client";

import Link from "next/link";
import { useRef } from "react";
import { useScroll, useTransform, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/Magnetic";
import { site } from "@/content/site";

/** Final orange CTA band with a parallaxing diamond pattern (CLAUDE.md §6.13). */
export function CtaBand({
  title = "Stop losing leads you already paid for.",
  text = "Book a demo and watch the AI call, qualify and follow up a lead — the way it would for your own ads.",
}: {
  title?: string;
  text?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-60, 60]);

  return (
    <section ref={ref} aria-labelledby="cta-title" className="relative overflow-hidden bg-signal">
      <m.div
        aria-hidden
        style={{
          y,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Crect x='26' y='26' width='20' height='20' transform='rotate(45 36 36)' fill='%230A0A0B' fill-opacity='0.08'/%3E%3C/svg%3E")`,
          backgroundSize: "72px 72px",
        }}
        className="absolute -inset-y-24 inset-x-0 [mask-image:linear-gradient(90deg,transparent,black_40%,black)]"
      />
      <div className="container-x relative py-20 md:py-28">
        <h2 id="cta-title" className="max-w-4xl text-[clamp(38px,6vw,84px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-ink">
          {title}
        </h2>
        <p className="mt-6 max-w-xl text-lg font-medium text-ink/80">{text}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Magnetic>
            <Button asChild size="lg" variant="ink">
              <Link prefetch={false} href="/demo">
                Book a demo <ArrowRight aria-hidden />
              </Link>
            </Button>
          </Magnetic>
          <Button asChild size="lg" variant="outline-ink">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden /> Chat on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
