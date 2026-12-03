import dynamic from "next/dynamic";
import { LeadEngineHero } from "@/components/sections/LeadEngineHero";
import { BentoServices } from "@/components/sections/BentoServices";
import { WhyUs, TrustStrip } from "@/components/sections/WhyTrust";
import { Faq } from "@/components/sections/Faq";
import { faq } from "@/content/faq";

// Below-the-fold interactive sections: still server-rendered (SEO), but split into their own
// chunks so React hydrates them as separate, smaller tasks after the hero is interactive.
const ScrollStory = dynamic(() =>
  import("@/components/sections/ScrollStory").then((m) => m.ScrollStory),
);
const CallDemo = dynamic(() =>
  import("@/components/sections/CallDemo").then((m) => m.CallDemo),
);
const WhatsAppSim = dynamic(() =>
  import("@/components/sections/WhatsAppSim").then((m) => m.WhatsAppSim),
);
const DashboardPreview = dynamic(() =>
  import("@/components/sections/DashboardPreview").then(
    (m) => m.DashboardPreview,
  ),
);
const RoiCalculator = dynamic(() =>
  import("@/components/sections/RoiCalculator").then((m) => m.RoiCalculator),
);
const Industries = dynamic(() =>
  import("@/components/sections/Industries").then((m) => m.Industries),
);
const PricingCards = dynamic(() =>
  import("@/components/sections/PricingCards").then((m) => m.PricingCards),
);
const CtaBand = dynamic(() =>
  import("@/components/sections/CtaBand").then((m) => m.CtaBand),
);

export default function Home() {
  return (
    <>
      <LeadEngineHero />
      <ScrollStory />
      <CallDemo />
      <WhatsAppSim />
      <DashboardPreview />
      <RoiCalculator />
      <BentoServices />
      <Industries />
      <PricingCards />
      <WhyUs />
      <TrustStrip />
      <Faq items={faq} />
      <CtaBand />
    </>
  );
}
