import type { Metadata } from "next";
import { LightZone } from "@/components/sections/LightZone";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ContactLayout } from "@/components/sections/ContactLayout";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Book a demo — AI Lead Automation",
  description: "See MGRS Global's AI voice agent call, qualify and follow up a lead on WhatsApp. Book a demo or join early access.",
  alternates: { canonical: "/demo" },
};

export default function DemoPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Book a demo", path: "/demo" }])} />
      <PageHero
        eyebrow={`Book a demo · ${site.product.status}`}
        title="See it call your leads."
        lead="Pick a time or send the form. We'll show the AI calling, qualifying and following up a lead — the way it would for your business."
        className="!pb-12 md:!pb-16"
      />
      <LightZone>
        <ContactLayout source="demo" />
      </LightZone>
    </>
  );
}
