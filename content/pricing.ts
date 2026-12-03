/**
 * Pricing — CLAUDE.md §12. ALL VALUES ARE PLACEHOLDERS until the pricing table is pasted in.
 * Set a number (INR per month) to show a price; leave `null` to show "TBC".
 */
export type Plan = {
  id: string;
  name: string;
  blurb: string;
  setupFee: number | null;
  monthly: number | null;
  annualPerMonth: number | null;
  leads: string;
  whatsapp: string;
  popular?: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "plan-1",
    name: "Starter [TBC]",
    blurb: "For businesses getting their first lead campaigns automated.",
    setupFee: null,
    monthly: null,
    annualPerMonth: null,
    leads: "[TBC] leads / AI calls",
    whatsapp: "[TBC] WhatsApp messages",
    features: ["Meta lead sync", "AI voice agent", "WhatsApp follow-up", "Client dashboard"],
  },
  {
    id: "plan-2",
    name: "Growth [TBC]",
    blurb: "For teams running ads every month and wanting every lead worked.",
    setupFee: null,
    monthly: null,
    annualPerMonth: null,
    leads: "[TBC] leads / AI calls",
    whatsapp: "[TBC] WhatsApp messages",
    popular: true,
    features: [
      "Everything in Starter",
      "Voice cloned in your own voice",
      "Lead scoring & tags",
      "Team notifications",
    ],
  },
  {
    id: "plan-3",
    name: "Scale [TBC]",
    blurb: "For high-volume advertisers and multi-location businesses.",
    setupFee: null,
    monthly: null,
    annualPerMonth: null,
    leads: "[TBC] leads / AI calls",
    whatsapp: "[TBC] WhatsApp messages",
    features: ["Everything in Growth", "Multiple campaigns & teams", "Reports & exports [TBC]", "Priority support"],
  },
];

export const addOns = [
  { name: "Meta ads management", price: "[TBC — ₹ / % of ad spend]", href: "/services/meta-ads" },
  { name: "Creatives & video", price: "[TBC — ₹ per pack]", href: "/services/creatives" },
];

/** Comparison table rows for /pricing. `true` = included, `false` = not, string = value. */
export const comparison: { group: string; rows: { label: string; tip?: string; values: (boolean | string)[] }[] }[] = [
  {
    group: "Leads & calling",
    rows: [
      { label: "Leads / AI calls per month", values: ["[TBC]", "[TBC]", "[TBC]"] },
      { label: "Meta lead ads sync", tip: "Leads from Facebook & Instagram lead forms arrive in seconds.", values: [true, true, true] },
      { label: "AI voice agent", values: [true, true, true] },
      { label: "Agent speaks in your cloned voice", tip: "Only with your written consent.", values: [false, true, true] },
      { label: "Languages", values: ["[TBC]", "[TBC]", "[TBC]"] },
    ],
  },
  {
    group: "Follow-up & tracking",
    rows: [
      { label: "WhatsApp messages per month", values: ["[TBC]", "[TBC]", "[TBC]"] },
      { label: "Lead scoring & tags", values: [false, true, true] },
      { label: "Client dashboard", values: [true, true, true] },
      { label: "Team notifications", values: [false, true, true] },
      { label: "Reports & exports", values: [false, false, "[TBC]"] },
    ],
  },
  {
    group: "Support",
    rows: [
      { label: "Setup & onboarding", values: ["[TBC]", "[TBC]", "[TBC]"] },
      { label: "Priority support", values: [false, false, true] },
    ],
  },
];

export const billingFaq = [
  { q: "Is there a setup fee?", a: "Each plan has a one-time setup fee covering onboarding, CRM connection and voice setup. [TBC — confirm amounts]" },
  { q: "Can I switch plans?", a: "Yes. You can move up or down a plan as your lead volume changes. [TBC — confirm terms]" },
  { q: "Is there a long lock-in?", a: "[TBC — confirm minimum term and notice period]" },
  { q: "What payment methods do you accept?", a: "[TBC]" },
];

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
