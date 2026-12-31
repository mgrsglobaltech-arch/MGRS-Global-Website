import type { Metadata } from "next";
import { LightZone } from "@/components/sections/LightZone";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead, CardGrid } from "@/components/sections/Blocks";
import { CtaBand } from "@/components/sections/CtaBand";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About MGRS Global — IT & AI Company in Hyderabad",
  description:
    "Founded in 2020 in Hyderabad, MGRS Global helps businesses turn ad spend into customers, with software and talent behind it.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Clarity", text: "Plain language, clear pricing and honest timelines." },
  { title: "Ownership", text: "We own outcomes, not just tasks." },
  { title: "Speed", text: "Short loops, fast decisions, working software early." },
  { title: "Long-term partnership", text: "We'd rather grow with you than win a one-off project." },
];

const timeline = [
  { year: "2020", title: "Founded in Hyderabad", text: "MGRS Global is established in Hyderabad, Telangana.", confirmed: true },
  { year: "2026", title: "AI Lead Automation early access", text: "Our AI lead automation product opens to businesses running Meta lead ads.", confirmed: true },
  { year: "Next", title: "First product clients", text: "Launch pricing for our first 20 AI Lead Automation clients: 50% off setup.", confirmed: true },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "About", path: "/about" }])} />
      <PageHero
        eyebrow="About MGRS Global"
        title="Built in Hyderabad to turn ad spend into customers."
        lead="Founded in 2020 in Hyderabad, MGRS Global helps businesses get more from the leads they already pay for — with the software and talent to back it up."
      />

      <LightZone>
      <Section labelledBy="story-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHead id="story-title" eyebrow="Our story" title="Why we started." />
          <Reveal className="space-y-5 text-lg text-muted-dark">
            <p>
              Businesses spend heavily on Facebook and Instagram ads, yet many leads are never called — or are called too late. We started MGRS
              Global to close that gap with an AI agent that calls every lead, qualifies them and follows up on WhatsApp.
            </p>
            <p>
              Alongside the product, we build custom software and apps, and help companies hire the tech talent they need — so one partner can
              support growth end to end.
            </p>
          </Reveal>
        </div>
      </Section>
      </LightZone>

      <Section labelledBy="mission-title">
        <div className="card relative overflow-hidden p-8 md:p-14">
          <div aria-hidden className="glow absolute -left-20 -top-20 h-96 w-96" />
          <p className="eyebrow relative">Mission</p>
          <p id="mission-title" className="relative mt-5 max-w-4xl text-[clamp(26px,3.2vw,44px)] font-extrabold leading-tight tracking-tight text-white">
            Help every growing business turn interest into revenue — automatically.
          </p>
        </div>
      </Section>

      <LightZone>
      <Section labelledBy="values-title">
        <SectionHead id="values-title" eyebrow="Values" title="How we work." />
        <CardGrid items={values} cols={4} />
      </Section>
      </LightZone>

      <Section labelledBy="team-title">
        <SectionHead id="team-title" eyebrow="Leadership" title="Meet the founder." />
        <Reveal className="mt-12">
          <div className="card grid gap-8 p-6 md:grid-cols-[280px_1fr] md:p-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink">
              <Image
                src="/images/singam-anil.webp"
                alt={`${site.founder.name}, ${site.founder.role} of MGRS Global`}
                fill
                sizes="(min-width: 768px) 280px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-col">
              <h3 className="text-3xl font-extrabold tracking-tight text-white">{site.founder.name}</h3>
              <p className="mt-1 font-semibold text-champagne">{site.founder.role}</p>
              <div className="mt-5 max-w-2xl space-y-4 text-muted-dark">
                <p>
                  {site.founder.name} founded MGRS Global in Hyderabad in 2020. He leads the company&apos;s AI lead automation product and its
                  software and IT staffing work, helping businesses stop losing the leads they already pay for.
                </p>
                <p>When you work with MGRS Global, you work directly with the founding team — from the first call to going live.</p>
              </div>
              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                <a href={`mailto:${site.email}`} className="rounded-full border border-line-dark px-4 py-2 text-[14px] font-semibold text-white hover:border-muted-dark-2">
                  {site.email}
                </a>
                {site.socials.linkedin ? (
                  <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line-dark px-4 py-2 text-[14px] font-semibold text-white">
                    LinkedIn <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                ) : (
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line-dark px-4 py-2 text-[14px] font-semibold text-white hover:border-muted-dark-2">
                    WhatsApp <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <LightZone>
      <Section labelledBy="timeline-title">
        <SectionHead id="timeline-title" eyebrow="Timeline" title="So far, and what's next." />
        <Stagger className="relative mt-12 grid gap-8 md:grid-cols-3">
          <div aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-line-dark md:block" />
          {timeline.map((t) => (
            <StaggerItem key={t.title} className="relative">
              <span aria-hidden className="relative block size-3.5 rotate-45 bg-signal" />
              <p className="mt-6 font-mono text-[13px] text-champagne">
                {t.year}
              </p>
              <h3 className="mt-2 text-xl font-bold text-white">{t.title}</h3>
              <p className="mt-2 text-muted-dark-2">{t.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section labelledBy="office-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHead id="office-title" eyebrow="Office" title="Come say hello." />
            <address className="mt-8 space-y-1 text-lg not-italic text-muted-dark">
              <p className="font-semibold text-white">{site.address.line1}</p>
              <p>{site.address.line2}</p>
              <p>{site.address.country}</p>
            </address>
            <p className="mt-6 text-muted-dark-2">We work with clients across India and worldwide.</p>
            <Link prefetch={false} href="/contact" className="mt-6 inline-flex items-center gap-2 font-semibold text-white hover:text-champagne">
              Get in touch <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
          <MapEmbed className="min-h-[360px]" />
        </div>
      </Section>
      </LightZone>

      <CtaBand />
    </>
  );
}
