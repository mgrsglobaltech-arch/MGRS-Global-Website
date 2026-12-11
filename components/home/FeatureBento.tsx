import Link from "next/link";
import { ArrowUpRight, CheckCheck, Play, Users } from "lucide-react";
import { Waveform } from "@/components/sections/Waveform";
import { cn } from "@/lib/utils";
import { LeadFunnel } from "./LeadFunnel";

const card = "bento-card group relative flex flex-col overflow-hidden rounded-[24px] border border-line-dark p-6 transition-colors hover:border-[#3b362f]";

function Head({ title, line }: { title: string; line: string }) {
  return (
    <div className="relative mt-auto pt-6">
      <h3 className="flex items-center justify-between gap-3 text-[19px] font-bold tracking-[-0.01em]">
        {title}
        <ArrowUpRight className="size-5 flex-none text-muted-dark-2 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-champagne" aria-hidden />
      </h3>
      <p className="mt-1.5 text-[15px] text-muted-dark-2">{line}</p>
    </div>
  );
}

/** Dark bento of visual cards — one short line each. */
export function FeatureBento() {
  return (
    <section aria-labelledby="bento-title" className="section">
      <div className="container-x">
        <h2 id="bento-title" className="h2 mx-auto max-w-3xl text-center">
          Everything between the ad and the sale.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-center text-[17px] text-muted-dark-2">One system captures, calls, qualifies and follows up — and shows you the numbers.</p>

        <div className="mt-14 grid gap-4 md:grid-cols-6">
          {/* Dashboard infographic */}
          <div className="bento-card relative overflow-hidden rounded-[24px] border border-line-dark p-5 sm:p-7 md:col-span-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-champagne">Live dashboard · This month</p>
                <h3 className="mt-1.5 text-[clamp(22px,2.6vw,30px)] font-extrabold tracking-[-0.02em]">From 1,240 leads to 168 bookings.</h3>
              </div>
              <span className="illustrative">Sample data · Illustrative</span>
            </div>
            <LeadFunnel />
          </div>

          {/* Voice */}
          <Link href="/product#call-demo" className={cn(card, "md:col-span-4 md:min-h-[320px]")}>
            <div aria-hidden className="absolute -right-20 -top-20 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(201_169_110/0.16),transparent)]" />
            <div className="relative flex items-center gap-4">
              <Waveform active bars={28} className="h-14 flex-1 justify-between" />
            </div>
            <p className="relative mt-5 max-w-md rounded-2xl border border-line-dark bg-ink/70 px-4 py-3 text-[14px] text-muted-dark">
              <span className="font-semibold text-white">Ravi (AI):</span> &ldquo;Are you planning to buy in the next three months?&rdquo;
            </p>
            <Head title="AI voice agent" line="Speaks in your own voice — only with your consent." />
          </Link>

          {/* WhatsApp */}
          <Link href="/product#whatsapp" className={cn(card, "md:col-span-2")}>
            <div className="space-y-2 text-[13px] text-white" aria-hidden>
              <p className="ml-auto w-fit rounded-xl rounded-tr-sm bg-[#005c4b] px-3 py-2">Here&apos;s your brochure</p>
              <p className="ml-auto flex w-fit items-center gap-1 rounded-xl rounded-tr-sm bg-[#005c4b] px-3 py-2">
                Visit booked <CheckCheck className="size-3.5 text-[#53bdeb]" />
              </p>
            </div>
            <Head title="WhatsApp follow-up" line="Follow-ups that never forget." />
          </Link>

          {/* Ads */}
          <Link href="/services/meta-ads" className={cn(card, "md:col-span-3")}>
            <div className="relative grid aspect-video place-items-center overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#2a1208,#0b0a09_60%)]" aria-hidden>
              <span className="grid size-12 place-items-center rounded-full bg-white/10 backdrop-blur">
                <Play className="size-5 translate-x-0.5 text-white" />
              </span>
              <span className="absolute bottom-2 left-2 rounded-md bg-black/50 px-2 py-0.5 text-[11px] text-white">Sponsored</span>
            </div>
            <Head title="Meta ads & creatives" line="We run the ads that feed it." />
          </Link>

          {/* CRM */}
          <Link href="/product#dashboard" className={cn(card, "md:col-span-3")}>
            <ul className="space-y-1.5" aria-hidden>
              {["Priya → Ready for sales", "Rahul → Callback Tue", "Ananya → Qualified"].map((r, i) => (
                <li key={r} className={cn("flex items-center gap-2 rounded-lg px-3 py-2 text-[13px]", i === 0 ? "bg-signal-soft text-white" : "bg-ink text-muted-dark-2")}>
                  <Users className="size-3.5" /> {r}
                </li>
              ))}
            </ul>
            <Head title="Your CRM, in sync" line="Outcomes land where your team works." />
          </Link>
        </div>
        <p className="illustrative mt-4 text-center">Sample data · Illustrative</p>
      </div>
    </section>
  );
}
