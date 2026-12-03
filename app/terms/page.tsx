import type { Metadata } from "next";
import { PageHero, PlaceholderSection } from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Terms", alternates: { canonical: "/terms" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of service" />
      <PlaceholderSection title="Coming in Phase 3" />
    </>
  );
}
