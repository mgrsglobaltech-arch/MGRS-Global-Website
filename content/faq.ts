import { site } from "./site";

/** Home/product FAQ — CLAUDE.md §6.12. */
export const faq: { q: string; a: string; link?: { href: string; label: string } }[] = [
  {
    q: "What does MGRS Global do?",
    a: "MGRS Global is an IT company in Hyderabad. Our main product is AI lead automation: it calls every lead from your Facebook and Instagram ads, qualifies them, follows up on WhatsApp and shows the results on a dashboard. We also build custom software and apps, and provide IT staffing and consulting.",
  },
  {
    q: "How does the AI voice agent work?",
    a: "When a lead fills in your Meta ad form, it arrives in the CRM and the AI voice agent calls them. It asks your qualifying questions — interest, budget, timeline and the best time to talk — records the answers as tags, and hands qualified leads to your team.",
  },
  {
    q: "Will the AI really sound like me? How is my voice used?",
    a: "Yes — the agent can speak in a cloned version of your own voice. We only clone a voice with the owner's written consent, and it is used only to call your own leads.",
  },
  { q: "Which languages does it speak?", a: "Telugu, Hindi and English are included in every plan. An extra language or an additional voice clone can be added for a one-time ₹10,000." },
  {
    q: "Does it work with my existing CRM?",
    a: "Every plan includes our own CRM and client dashboard. If you already use Zoho, HubSpot or Salesforce, we can connect it for a one-time ₹25,000–50,000.",
  },
  {
    q: "What does it cost?",
    a: "Plans start at ₹30,000 a month (Starter, up to 1,000 leads) plus a one-time setup fee, GST extra. Growth is ₹60,000 and Full-Funnel — with Meta ads and creatives included — is ₹1,50,000 a month. Our first 20 clients get 50% off setup.",
    link: { href: "/pricing", label: "See pricing" },
  },
  {
    q: "Do you also build custom software and provide developers?",
    a: "Yes. We build web apps, Android and iOS apps and custom business software, and we provide developers through contract, contract-to-hire, permanent placement and dedicated remote teams.",
    link: { href: "/services", label: "Explore services" },
  },
  {
    q: "Where are you based?",
    a: `${site.address.line1}, ${site.address.short}. We work with clients worldwide.`,
  },
];
