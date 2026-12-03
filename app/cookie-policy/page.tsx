import type { Metadata } from "next";
import { PageHero, PlaceholderSection } from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Cookie policy", alternates: { canonical: "/cookie-policy" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Cookie policy" />
      <PlaceholderSection title="Coming in Phase 3" />
    </>
  );
}
