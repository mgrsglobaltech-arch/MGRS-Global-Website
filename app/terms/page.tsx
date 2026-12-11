import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms for using the MGRS Global website, AI lead automation product and IT services, including billing and usage.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" updated="4 December 2026">
      <p>
        These terms apply to your use of {site.url}. Services such as AI lead automation, software development and staffing are governed by a
        separate written agreement with each client. If that agreement conflicts with these terms, the agreement applies.
      </p>

      <h2>1. Website content</h2>
      <p>
        Content on this website is for general information. Product demos, sample data, call scripts and calculator results are illustrative
        and are not a promise of specific results.
      </p>

      <h2>2. Acceptable use</h2>
      <ul>
        <li>Don&apos;t misuse the website, attempt to break its security or submit false information.</li>
        <li>Don&apos;t use our forms to send spam or unlawful content.</li>
      </ul>

      <h2>3. Product use by clients</h2>
      <ul>
        <li>Clients must only provide leads who have consented to be contacted, and must comply with applicable telemarketing rules.</li>
        <li>Clients must hold the rights and written consent for any voice they ask us to clone.</li>
        <li>WhatsApp messaging must follow WhatsApp Business policies.</li>
      </ul>

      <h2>4. Intellectual property</h2>
      <p>The MGRS Global name, logo and website content belong to {site.name}. Don&apos;t use them without permission.</p>

      <h2>5. Liability</h2>
      <p>
        This website is provided “as is”. To the extent permitted by law, we are not liable for any indirect or consequential loss arising from
        your use of it.
      </p>

      <h2>6. Governing law</h2>
      <p>These terms are governed by the laws of India; courts in Hyderabad, Telangana have exclusive jurisdiction.</p>

      <h2>7. Credits</h2>
      <p>
        Demo call voices on this website are synthetic sample voices generated with the open-source Piper text-to-speech engine, using
        voice models trained on openly licensed datasets: IndicVoices-R (CC BY 4.0) for Telugu, Google&apos;s crowdsourced Tamil and
        Kannada speech datasets (CC BY-SA 4.0), and public-domain English voices. Hindi demos use your device&apos;s own voice. They are not
        anyone&apos;s cloned voice.
      </p>

      <h2>8. Contact</h2>
      <p>
        {site.name} · GSTIN {site.gstin} · <a href={`mailto:${site.email}`}>{site.email}</a> · {site.phone.display}
      </p>
    </LegalPage>
  );
}
