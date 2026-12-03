import type { Metadata } from "next";
import { PageHero, PlaceholderSection } from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "AI Lead Automation", alternates: { canonical: "/product" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="AI Lead Automation" title="Every lead called, qualified and followed up." />
      <PlaceholderSection title="Coming in Phase 3" />
    </>
  );
}
