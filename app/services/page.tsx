import type { Metadata } from "next";
import { PageHero, PlaceholderSection } from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Services", alternates: { canonical: "/services" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Services" title="Leads, software and talent — one partner." />
      <PlaceholderSection title="Coming in Phase 3" />
    </>
  );
}
