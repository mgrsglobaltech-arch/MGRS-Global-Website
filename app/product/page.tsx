import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Mic, MessageCircle, Database } from "lucide-react";
import { Eyebrow } from "@/components/brand/Diamond";
import { LightStrands } from "@/components/visual/LightStrands";
import { Section, SectionHead, ProcessSteps, CardGrid, Tbc } from "@/components/sections/Blocks";
import { ScrollStory } from "@/components/sections/ScrollStory";
import { CallDemo } from "@/components/sections/CallDemo";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { WhatsAppSim } from "@/components/sections/WhatsAppSim";
import { PricingCards } from "@/components/sections/PricingCards";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { HeroDiamond, StaticDiamond } from "@/components/three/HeroDiamond";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/Magnetic";
import { faq } from "@/content/faq";
import { consentPoints, integrations, productFeatures, setupDays, setupSteps } from "@/content/product";
import { site } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs, productLd } from "@/lib/seo";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { solutions, industryPages } from "@/content/seo-pages";

export const metadata: Metadata = {
  title: "AI Voice Agent & Lead Automation for Meta Ads",
  description:
    "MGRS Global's AI lead automation calls every Facebook & Instagram lead in your own cloned voice, qualifies them, follows up on WhatsApp and tracks it all on a dashboard.",
  alternates: { canonical: "/product" },
};

const consentIcons = [ShieldCheck, Mic, MessageCircle, Database];

export default function ProductPage() {
  return (
    <>
      <JsonLd data={[productLd(), breadcrumbs([{ name: "AI Lead Automation", path: "/product" }])]} />
      <section className="noise relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44" aria-labelledby="product-title">
        {/* Strands converge on the diamond: left half on desktop, a faded backdrop on mobile */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] lg:block">
          <div className="absolute inset-y-0 right-0 aspect-[3/2]">
            <LightStrands className="absolute inset-0 size-full" />
            <div className="absolute left-[77.8%] top-1/2 hidden aspect-[4/5] w-[22%] max-w-[240px] -translate-x-1/2 -translate-y-1/2 lg:block">
              <HeroDiamond />
            </div>
          </div>
        </div>
        <div className="container-x relative grid lg:grid-cols-[1fr_1.05fr]">
          <div className="hidden lg:block" />
          <div>
            {/* Phones: compact strands visual above the copy */}
            <div aria-hidden className="relative -mx-5 -mt-6 mb-6 aspect-[3/2] overflow-hidden sm:-mx-8 lg:hidden">
              <LightStrands className="absolute inset-0 size-full" />
              <div className="absolute left-[77.8%] top-1/2 aspect-[4/5] w-[22%] -translate-x-1/2 -translate-y-1/2">
                <StaticDiamond />
              </div>
            </div>
            <Eyebrow>{site.product.nameTbc ? "AI Lead Automation" : `AI Lead Automation · ${site.product.name}`}</Eyebrow>
            <h1 id="product-title" className="h1 mt-6 !text-[clamp(40px,5.6vw,84px)]">
              Every lead called, qualified and followed up<span className="text-signal">.</span>
            </h1>
            <p className="lead mt-7 max-w-xl">{site.supporting}</p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="pill !tracking-[0.12em] text-white">
                <span className="size-1.5 animate-pulse rounded-full bg-signal" /> Early access open · 50% off setup for our first 20 clients
              </span>
              <div className="flex w-full flex-wrap gap-3">
                <Magnetic>
                  <Button asChild size="lg">
                    <Link prefetch={false} href="/demo">
                      Join early access / Book a demo <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                </Magnetic>
                <Button asChild size="lg" variant="outline">
                  <a href="#how-it-works">See how it works</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section labelledBy="features-title">
        <SectionHead id="features-title" eyebrow="Features" title="Everything between the ad and the sale." />
        <CardGrid items={productFeatures} cols={4} />
      </Section>

      <Section labelledBy="int-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead id="int-title" eyebrow="Integrations" title="Plugs into what you already use." />
          <ul className="grid gap-3 sm:grid-cols-2">
            {integrations.map((i) => (
              <li key={i.name} className="card flex items-start gap-4 p-5">
                <span className="grid size-10 flex-none place-items-center rounded-lg bg-ink-3">
                  <Check className="size-4 text-champagne" aria-hidden />
                </span>
                <span>
                  <span className="block font-bold text-white">
                    {i.name} {!i.confirmed && <Tbc />}
                  </span>
                  <span className="block text-[14px] text-muted-dark-2">{i.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ScrollStory />
      <CallDemo />
      <WhatsAppSim />
      <DashboardPreview />

      <Section labelledBy="setup-title">
        <SectionHead
          id="setup-title"
          eyebrow="Setup"
          title={setupDays ? `Live in ${setupDays} days.` : "Live fast, with us doing the setup."}
          lead="We handle the setup with you, start to finish."
        />
        <ProcessSteps steps={setupSteps} />
      </Section>

      <Section labelledBy="consent-title">
        <SectionHead
          id="consent-title"
          eyebrow="Security & consent"
          title="Built on consent, not cold calling."
          lead="The agent only talks to people who asked to hear from you."
        />
        <CardGrid items={consentPoints.map((c, i) => ({ ...c, icon: consentIcons[i] }))} cols={4} />
      </Section>

      <PricingCards />
      <Faq items={faq.slice(1, 7)} title="Product questions." />
      <RelatedLinks
        eyebrow="Explore"
        title="By feature and industry."
        links={[
          ...solutions.map((o) => ({ href: `/solutions/${o.slug}`, label: o.eyebrow, text: o.metaDescription.split(".")[0] + "." })),
          ...industryPages.map((o) => ({ href: `/industries/${o.slug}`, label: `For ${o.name.toLowerCase()}`, text: o.title })),
        ]}
      />
      <CtaBand />
    </>
  );
}
