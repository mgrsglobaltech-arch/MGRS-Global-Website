import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Mic, MessageCircle, Database } from "lucide-react";
import { Eyebrow } from "@/components/brand/Diamond";
import { Section, SectionHead, ProcessSteps, CardGrid, Tbc } from "@/components/sections/Blocks";
import { ScrollStory } from "@/components/sections/ScrollStory";
import { CallDemo } from "@/components/sections/CallDemo";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { WhatsAppSim } from "@/components/sections/WhatsAppSim";
import { PricingCards } from "@/components/sections/PricingCards";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProductHeroDemo } from "@/components/sections/ProductHeroDemo";
import { LightZone } from "@/components/sections/LightZone";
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
      <section className="noise relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40" aria-labelledby="product-title">
        <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div aria-hidden className="glow absolute -top-40 right-0 h-[520px] w-[720px]" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 [&>*]:min-w-0">
          <div>
            <Eyebrow>{site.product.nameTbc ? "AI Lead Automation" : `AI Lead Automation · ${site.product.name}`}</Eyebrow>
            <h1 id="product-title" className="h1 mt-6 !text-[clamp(40px,5.2vw,80px)]">
              Every lead called, qualified and followed up<span className="text-signal">.</span>
            </h1>
            <p className="lead mt-7 max-w-xl">{site.supporting}</p>
            <p className="mt-4 text-[15px] text-muted-dark-2">AI voice agent in Telugu, Hindi &amp; English · WhatsApp follow-up · Live dashboard</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <span className="pill !whitespace-normal !tracking-[0.12em] text-left leading-snug text-white">
                <span className="size-1.5 flex-none animate-pulse rounded-full bg-signal" /> Early access open · 50% off setup for our first 20 clients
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
          <ProductHeroDemo className="mx-auto w-full max-w-[560px] lg:mr-0" />
        </div>
      </section>

      <LightZone>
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
      </LightZone>

      <ScrollStory />
      <CallDemo />
      <LightZone>
        <WhatsAppSim />
      </LightZone>
      <DashboardPreview />

      <LightZone>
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
      </LightZone>

      <PricingCards />
      <LightZone>
      <Faq items={faq.slice(1, 7)} title="Product questions." />
      <RelatedLinks
        eyebrow="Explore"
        title="By feature and industry."
        links={[
          ...solutions.map((o) => ({ href: `/solutions/${o.slug}`, label: o.eyebrow, text: o.metaDescription.split(".")[0] + "." })),
          ...industryPages.map((o) => ({ href: `/industries/${o.slug}`, label: `For ${o.name.toLowerCase()}`, text: o.title })),
        ]}
      />
      </LightZone>
      <CtaBand />
    </>
  );
}
