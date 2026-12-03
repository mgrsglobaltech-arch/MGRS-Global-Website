import type { Metadata } from "next";
import { PageHero, PlaceholderSection } from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Pricing", alternates: { canonical: "/pricing" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Simple plans. No surprises." />
      <PlaceholderSection title="Coming in Phase 3" />
    </>
  );
}
