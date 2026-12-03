"use client";

import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { site } from "@/content/site";

/** Cal.com booking embed (NEXT_PUBLIC_CAL_LINK, e.g. "mgrs/demo"). Placeholder until configured. */
export function CalEmbed() {
  const link = process.env.NEXT_PUBLIC_CAL_LINK;
  if (link) {
    return (
      <iframe
        title="Book a demo"
        src={`https://cal.com/${link}?embed=true&theme=dark&layout=month_view`}
        className="h-[680px] w-full rounded-2xl border border-line-dark bg-ink"
        loading="lazy"
      />
    );
  }
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-line-dark bg-ink p-8 text-center">
      <span className="grid size-12 place-items-center rounded-xl bg-ink-3 text-signal">
        <CalendarCheck className="size-5" aria-hidden />
      </span>
      <p className="mt-5 font-semibold text-white">Online booking is coming soon</p>
      <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-muted-dark-2">Cal.com link [TBC]</p>
      <p className="mt-4 max-w-xs text-[15px] text-muted-dark">Until then, send the form or reach us directly and we&apos;ll set up a time.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-[14px] font-semibold text-ink">
          <MessageCircle className="size-4" aria-hidden /> WhatsApp
        </a>
        <a href={site.phone.tel} className="inline-flex items-center gap-2 rounded-full border border-line-dark px-4 py-2 text-[14px] font-semibold text-white">
          <Phone className="size-4" aria-hidden /> {site.phone.display}
        </a>
      </div>
    </div>
  );
}
