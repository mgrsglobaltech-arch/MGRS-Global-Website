import type { Metadata } from "next";
import { LightZone } from "@/components/sections/LightZone";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import Link from "next/link";
import { Check, Minus, Info, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Blocks";
import { PricingCards } from "@/components/sections/PricingCards";
import { Faq } from "@/components/sections/Faq";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { CtaBand } from "@/components/sections/CtaBand";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { addOns, billingFaq, comparison, enterprise, extraUsage, formatINR, plans } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Pricing — AI Lead Automation Plans",
  description: "Plans for MGRS Global's AI lead automation, sized to your monthly lead volume, plus Meta ads management and creatives add-ons.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Pricing", path: "/pricing" }])} />
      <PageHero
        eyebrow="Pricing"
        title="Clear prices. No surprises."
        lead="Pick a plan by your monthly lead volume. Every plan includes setup by our team, your voice clone and calls in Telugu, Hindi and English."
      />
      <PricingCards showHeading={false} showCompareLink={false} />

      <LightZone className="mt-16">
      <Section id="compare" labelledBy="compare-title">
        <SectionHead id="compare-title" eyebrow="Compare" title="Compare all features." />
        <div className="mt-10 overflow-x-auto rounded-[20px] border border-line-dark lg:overflow-visible">
          <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
            <caption className="sr-only">Plan comparison</caption>
            <thead className="lg:sticky lg:top-[72px] lg:z-10">
              <tr className="bg-ink-2/95 backdrop-blur">
                <th scope="col" className="w-[34%] rounded-tl-[20px] px-5 py-5 font-semibold text-muted-dark-2">Features</th>
                {plans.map((p) => (
                  <th key={p.id} scope="col" className="px-5 py-5 text-center last:rounded-tr-[20px]">
                    <span className="block font-extrabold text-white">{p.name}</span>
                    {p.popular && <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.12em] text-champagne">Most popular</span>}
                  </th>
                ))}
              </tr>
            </thead>
            {comparison.map((g) => (
              <tbody key={g.group}>
                <tr>
                  <th colSpan={4} scope="colgroup" className="border-t border-line-dark bg-ink px-5 pb-2 pt-7 text-[12px] font-bold uppercase tracking-[0.16em] text-muted-dark-2">
                    {g.group}
                  </th>
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.label} className="border-t border-line-dark transition-colors hover:bg-white/[0.02]">
                    <th scope="row" className="px-5 py-4 font-medium text-muted-dark">
                      <span className="inline-flex items-center gap-1.5">
                        {r.label}
                        {r.tip && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button type="button" aria-label={`About ${r.label}`} className="text-muted-dark-2 hover:text-white">
                                <Info className="size-3.5" aria-hidden />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent>{r.tip}</TooltipContent>
                          </Tooltip>
                        )}
                      </span>
                    </th>
                    {r.values.map((v, i) => (
                      <td key={i} className="px-5 py-4 text-center">
                        {v === true ? (
                          <Check className="mx-auto size-5 text-champagne" aria-label="Included" />
                        ) : v === false ? (
                          <Minus className="mx-auto size-5 text-line-dark" aria-label="Not included" />
                        ) : (
                          <span className="font-mono text-[13px] text-muted-dark-2">{v}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </Section>

      <Section labelledBy="addons-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHead id="addons-title" eyebrow="Add-ons & extra usage" title="Only pay for more when you need it." lead="Add services any time. Usage above your plan is billed at these rates (GST extra)." />
            <ul className="mt-8 divide-y divide-line-dark rounded-[20px] border border-line-dark">
              {extraUsage.map((u) => (
                <li key={u.name} className="flex items-center justify-between gap-4 px-5 py-4 text-[15px]">
                  <span className="text-muted-dark">{u.name}</span>
                  <span className="font-mono text-[14px] text-white">{u.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {addOns.map((a) => (
              <li key={a.name} className="card flex flex-col p-6">
                <span className="text-lg font-bold text-white">{a.name}</span>
                <span className="mt-2 text-[14px] text-muted-dark-2">{a.price}</span>
                <Link prefetch={false} href={a.href} className="group mt-auto pt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-white">
                  Learn more<span className="sr-only"> about {a.name}</span> <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="enterprise" labelledBy="enterprise-title">
        <div className="relative overflow-hidden rounded-[20px] border border-line-dark bg-ink-2 p-8 md:p-12">
          <div aria-hidden className="glow absolute -right-24 -top-24 h-96 w-96" />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 id="enterprise-title" className="h2 !text-[clamp(28px,3.4vw,44px)]">Enterprise · from {formatINR(enterprise.from)} / month</h2>
              <p className="lead mt-4">{enterprise.text} Let&apos;s design a plan together.</p>
            </div>
            <Button asChild size="lg">
              <Link prefetch={false} href="/contact?interest=AI%20Lead%20Automation%20(Enterprise)">Talk to us</Link>
            </Button>
          </div>
        </div>
      </Section>

      </LightZone>
      <RoiCalculator />
      <LightZone>
        <Faq items={billingFaq} title="Billing questions." />
      </LightZone>
      <CtaBand />
    </>
  );
}
