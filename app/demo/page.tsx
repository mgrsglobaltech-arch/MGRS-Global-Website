import type { Metadata } from "next";
import { PageHero, PlaceholderSection } from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Book a demo", alternates: { canonical: "/demo" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Book a demo" title="See it call your leads." />
      <PlaceholderSection title="Coming in Phase 3" />
    </>
  );
}
