import type { Metadata } from "next";
import { LightZone } from "@/components/sections/LightZone";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { breadcrumbs } from "@/lib/seo";
import { guides, guidesHub } from "@/content/seo-pages";
import { Section } from "@/components/sections/Blocks";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = {
  title: "Guides — Lead Follow-up, AI Calling & Lead Qualification",
  description:
    "Practical guides for businesses running Facebook and Instagram lead ads: how to follow up, which questions to ask, and when to use an AI voice agent.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Guides", path: "/guides" }])} />
      <PageHero
        eyebrow="Guides"
        title="Get more from every lead."
        lead="Short, practical guides on following up lead ads, qualifying leads and using AI calling — written for Indian businesses."
      />
      <LightZone>
      <RelatedLinks
        eyebrow="All guides"
        title="Read the guides."
        links={guides.map((g) => ({ href: `/guides/${g.slug}`, label: g.title, text: `${g.readMinutes} min read` }))}
      />
      <Section>
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted-dark">
          {guidesHub.intro.map((p) => (
            <p key={p.slice(0, 30)}>{p}</p>
          ))}
        </div>
      </Section>
      <Faq items={guidesHub.faq} />
      </LightZone>
      <CtaBand />
    </>
  );
}
