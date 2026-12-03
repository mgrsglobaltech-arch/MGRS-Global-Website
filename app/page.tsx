import { PipelineHero } from "@/components/sections/PipelineHero";
import { ScrollStory } from "@/components/sections/ScrollStory";
import { CallDemo } from "@/components/sections/CallDemo";
import { WhatsAppSim } from "@/components/sections/WhatsAppSim";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { BentoServices } from "@/components/sections/BentoServices";
import { Industries } from "@/components/sections/Industries";
import { PricingCards } from "@/components/sections/PricingCards";
import { WhyUs, TrustStrip } from "@/components/sections/WhyTrust";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { faq } from "@/content/faq";

export default function Home() {
  return (
    <>
      <PipelineHero />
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
