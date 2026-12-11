import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { breadcrumbs } from "@/lib/seo";
import { industryPages } from "@/content/seo-pages";

export const metadata: Metadata = {
  title: "Industries — AI Lead Calling & Qualification",
  description:
    "See how MGRS Global's AI voice agent calls and qualifies leads for real estate, education, healthcare, car dealers, interiors and local service businesses.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Industries", path: "/industries" }])} />
      <PageHero
        eyebrow="Industries"
        title="Made for businesses that run lead ads."
        lead="Pick your industry to see the questions our AI asks, the WhatsApp follow-ups it sends and the outcome it books."
      />
      <RelatedLinks
        eyebrow="Choose your industry"
        title="Who it's for."
        links={industryPages.map((p) => ({ href: `/industries/${p.slug}`, label: p.name, text: p.title }))}
      />
      <CtaBand />
    </>
  );
}
