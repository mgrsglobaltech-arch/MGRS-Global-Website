import type { Metadata } from "next";
import { PageHero, PlaceholderSection } from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="About" title="Built in Hyderabad to turn ad spend into customers." />
      <PlaceholderSection title="Coming in Phase 3" />
    </>
  );
}
