import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { CookieSettingsButton } from "@/components/layout/ConsentBanner";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "Which cookies the MGRS Global website uses, why we use them, and how you can change or withdraw your cookie choices.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePage() {
  return (
    <LegalPage title="Cookie policy" updated="4 December 2026">
      <p>We use a small number of cookies and similar technologies. Non-essential cookies are only set after you agree.</p>

      <h2>Essential</h2>
      <p>Needed for the site to work — for example remembering your cookie choice and protecting forms from spam (Cloudflare Turnstile).</p>

      <h2>Analytics (optional)</h2>
      <p>Help us understand which pages are useful so we can improve them (Google Analytics 4).</p>

      <h2>Advertising (optional)</h2>
      <p>The Meta Pixel helps us measure our Facebook and Instagram ads and show relevant ads.</p>

      <h2>Third-party embeds</h2>
      <p>The office map (Google Maps) and booking calendar (Cal.com) load only when you open them, and may set their own cookies.</p>

      <h2>Changing your choice</h2>
      <p>You can change your choice at any time:</p>
      <CookieSettingsButton />
    </LegalPage>
  );
}
