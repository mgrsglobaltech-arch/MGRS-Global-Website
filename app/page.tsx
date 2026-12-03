import { PageHero, PlaceholderSection } from "@/components/sections/PageHero";

export default function Home() {
  return (
    <>
      <PageHero
        eyebrow="AI lead automation · Software · IT talent"
        title="Every lead called, qualified and followed up — automatically."
        lead="Your ads bring in leads. Our AI calls them in your voice, follows up on WhatsApp, and shows you exactly who's ready to buy."
      />
      <PlaceholderSection title="Home sections" note="Phase 2: pipeline hero, scroll story, call demo, WhatsApp simulator, dashboard, ROI, bento, pricing, FAQ, CTA" />
    </>
  );
}
