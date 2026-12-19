import type { Metadata } from "next";
import { LightZone } from "@/components/sections/LightZone";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Blocks";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Software, IT Staffing & Meta Ads Services",
  description:
    "Software & app development, IT staffing & consulting, Meta ads management and ad creatives from MGRS Global in Hyderabad.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Services", path: "/services" }])} />
      <PageHero
        eyebrow="Services"
        title="Leads, software and talent — one partner."
        lead="Alongside our AI lead automation product, we build software, place tech talent and run the ads and creatives that feed your pipeline."
      />
      <section aria-label="All services" className="pb-24">
        <div className="container-x grid gap-3 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 0.08} className="h-full">
              <SpotlightCard tilt className="h-full">
                <Link href={`/services/${s.slug}`} className="flex h-full flex-col p-7 md:p-10">
                  <span className="font-mono text-[13px] text-muted-dark-2">0{i + 1}</span>
                  <h2 className="mt-8 text-3xl font-extrabold tracking-tight text-white md:text-4xl">{s.name}</h2>
                  <p className="mt-3 max-w-md text-muted-dark-2">{s.short}</p>
                  <span className="mt-10 inline-flex items-center gap-2 font-semibold text-white">
                    Explore
                    <span className="grid size-9 place-items-center rounded-full border border-line-dark transition-all duration-300 group-hover/spot:rotate-45 group-hover/spot:border-signal group-hover/spot:bg-signal group-hover/spot:text-ink">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </span>
                </Link>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>
      <LightZone>
      <Section labelledBy="product-cta">
        <div className="card flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10">
          <SectionHead id="product-cta" eyebrow="Our product" title="Running Meta lead ads?" lead="See how our AI calls, qualifies and follows up every lead automatically." />
          <Link href="/product" className="inline-flex flex-none items-center gap-2 rounded-full bg-signal px-6 py-3 font-semibold text-ink">
            AI Lead Automation <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Section>
      </LightZone>
      <CtaBand title="Let's build what's next." text="Tell us what you need — software, a team or more customers — and we'll come back with a plan." />
    </>
  );
}
