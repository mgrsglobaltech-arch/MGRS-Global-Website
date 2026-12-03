import type { Metadata } from "next";
import { PageHero, PlaceholderSection } from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy-policy" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" />
      <PlaceholderSection title="Coming in Phase 3" />
    </>
  );
}
