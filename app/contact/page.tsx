import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ContactLayout } from "@/components/sections/ContactLayout";

export const metadata: Metadata = {
  title: "Contact — Hyderabad",
  description: "Contact MGRS Global in Kondapur, Hyderabad. Call or WhatsApp +91 90190 86169 or email singamanil@mgrsglobal.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Contact", path: "/contact" }])} />
      <PageHero
        eyebrow="Contact"
        title="Let's talk."
        lead="Tell us about your leads, your software idea or the team you need. We usually reply within a working day. [TBC]"
        className="!pb-12 md:!pb-16"
      />
      <ContactLayout source="contact" />
    </>
  );
}
