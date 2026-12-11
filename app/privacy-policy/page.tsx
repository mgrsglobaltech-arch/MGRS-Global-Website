import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How MGRS Global collects, uses, stores and protects personal data, and your rights under India's DPDP Act 2023.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="4 December 2026">
      <p>
        This policy explains how {site.name} (“we”, “us”) collects and uses personal data when you visit {site.url}, contact us, apply for a
        job, or when our clients use our AI lead automation product.
      </p>

      <h2>1. Who we are</h2>
      <p>
        {site.name} (GSTIN {site.gstin}), {site.address.line1}, {site.address.line2}, {site.address.country}. Contact:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>, {site.phone.display}.
      </p>
      <p>
        Grievance officer under the DPDP Act, 2023: {site.founder.name}, {site.founder.role} —{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. We aim to respond to grievances within 30 days.
      </p>

      <h2>2. Data we collect on this website</h2>
      <ul>
        <li>Details you submit in our forms: name, company, email, phone, interest, ad-spend range and your message.</li>
        <li>Job applications: the details above plus your CV and any links you share.</li>
        <li>Usage data (pages visited, device and browser) through analytics and advertising cookies — only after you consent.</li>
      </ul>

      <h2>3. How we use it</h2>
      <ul>
        <li>To respond to your enquiry, schedule demos and provide quotes.</li>
        <li>To assess job applications.</li>
        <li>To measure and improve our website and advertising, if you consent to cookies.</li>
      </ul>
      <p>Website enquiries are stored in our own CRM and sent to our team by email.</p>

      <h2>4. Our AI lead automation product</h2>
      <p>When a business (our client) uses our product, we process their leads&apos; data on the client&apos;s behalf:</p>
      <ul>
        <li>We call only people who submitted the client&apos;s ad form and agreed to be contacted.</li>
        <li>
          Calls may be recorded and transcribed to qualify the lead and improve call quality; leads are informed at the start of the call.
        </li>
        <li>A client&apos;s voice is cloned only with that person&apos;s written consent, and used only to call that client&apos;s own leads.</li>
        <li>WhatsApp messages are sent through the official WhatsApp Business API and follow its policies.</li>
        <li>Lead data belongs to the client. We do not sell it or use it for other clients.</li>
      </ul>

      <h2>5. Sharing</h2>
      <p>
        We share data only with service providers that help us run our services (for example email delivery, hosting, telephony and messaging
        providers) under contract, or where the law requires it. These include website hosting (Vercel), email delivery (Resend), voice AI and
        telephony providers, the WhatsApp Business API (Meta) and, if you consent to cookies, analytics and advertising tools (Google and Meta).
        Some providers may process data outside India, with appropriate safeguards.
      </p>

      <h2>6. Retention</h2>
      <p>We keep data only as long as needed for the purposes above or as required by law:</p>
      <ul>
        <li>Website enquiries: up to 24 months after our last contact with you.</li>
        <li>Job applications: up to 12 months, unless you ask us to delete them sooner.</li>
        <li>Client lead data: for the duration of the client&apos;s contract, then deleted or returned to the client within 90 days.</li>
      </ul>

      <h2>7. Your rights</h2>
      <p>
        Under the Digital Personal Data Protection Act, 2023 you may request access to, correction of, or erasure of your personal data,
        withdraw consent, and nominate someone to exercise your rights. Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>8. Security</h2>
      <p>We use reasonable technical and organisational measures to protect personal data.</p>

      <h2>9. Changes</h2>
      <p>We may update this policy. The latest version will always be on this page.</p>
    </LegalPage>
  );
}
