import type { Metadata } from "next";
import { PageHero, PlaceholderSection } from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk." />
      <PlaceholderSection title="Coming in Phase 3" />
    </>
  );
}
