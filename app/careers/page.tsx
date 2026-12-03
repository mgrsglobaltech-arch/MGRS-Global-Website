import type { Metadata } from "next";
import { PageHero, PlaceholderSection } from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Careers", alternates: { canonical: "/careers" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Build what's next with us." />
      <PlaceholderSection title="Coming in Phase 3" />
    </>
  );
}
