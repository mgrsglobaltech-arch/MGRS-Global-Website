import dynamic from "next/dynamic";
import { LeadEngineHero } from "@/components/sections/LeadEngineHero";
import { IntroSplash } from "@/components/home/IntroSplash";
import { FeatureBento } from "@/components/home/FeatureBento";
import { GlobalReach } from "@/components/home/GlobalReach";
import { UseCases } from "@/components/home/UseCases";
import { ContactGlow } from "@/components/home/ContactGlow";
import { MoreFromMgrs } from "@/components/home/MoreFromMgrs";
import { Faq } from "@/components/sections/Faq";
import { faq } from "@/content/faq";

// Interactive sections below the fold get their own chunks.
const HowItWorks = dynamic(() => import("@/components/home/HowItWorks").then((m) => m.HowItWorks));
const TryIt = dynamic(() => import("@/components/home/TryIt").then((m) => m.TryIt));
const PricingCards = dynamic(() => import("@/components/sections/PricingCards").then((m) => m.PricingCards));

/** Home — short copy, alternating dark and light panels. */
export default function Home() {
  return (
    <>
      <IntroSplash />
      <LeadEngineHero />
      <HowItWorks />
      <FeatureBento />
      <GlobalReach />
      <TryIt />
      <div className="h-4 md:h-6" />
      <UseCases />
      <PricingCards />
      <Faq items={faq.slice(0, 5)} />
      <ContactGlow />
      <MoreFromMgrs />
    </>
  );
}
