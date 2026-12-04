/**
 * Pricing — confirmed price list (2027 projection sheet). All prices in INR, GST extra.
 * Annual billing = 2 months free, so annualPerMonth = monthly × 10 / 12.
 */
export type Plan = {
  id: string;
  name: string;
  blurb: string;
  setupFee: number;
  monthly: number;
  annualPerMonth: number;
  /** Usage limits — shown first on the card. */
  limits: string[];
  popular?: boolean;
  features: string[];
};

const annual = (monthly: number) => Math.round((monthly * 10) / 12);

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    blurb: "For businesses automating their first Meta lead campaigns.",
    setupFee: 75000,
    monthly: 30000,
    annualPerMonth: annual(30000),
    limits: ["Up to 1,000 leads a month", "1,500 AI voice-call minutes", "3,000 WhatsApp messages"],
    features: ["Calls in Telugu, Hindi & English", "Your own voice clone", "CRM & client dashboard"],
  },
  {
    id: "growth",
    name: "Growth",
    blurb: "For teams running ads every month who want every lead worked.",
    setupFee: 100000,
    monthly: 60000,
    annualPerMonth: annual(60000),
    limits: ["Up to 3,000 leads a month", "3,500 AI voice-call minutes", "9,000 WhatsApp messages"],
    popular: true,
    features: ["Everything in Starter", "Call-back scheduling", "Two-way WhatsApp chat", "Weekly reports"],
  },
  {
    id: "full-funnel",
    name: "Full-Funnel",
    blurb: "We run the ads, make the creatives and work every lead.",
    setupFee: 150000,
    monthly: 150000,
    annualPerMonth: annual(150000),
    limits: ["Everything in Growth", "Meta ads management", "8 ad creatives + 4 video ads (reels) a month"],
    features: ["Creatives by Signadz Studios", "Meta ad spend paid separately by you"],
  },
];

export const enterprise = {
  from: 250000,
  text: "For multiple branches, unlimited leads or custom software integrations.",
};

export const launchOffer = "Launch offer: 50% off setup for our first 20 clients.";

export const terms = ["Prices exclude GST", "Minimum 3-month contract", "Pay annually, get 2 months free"];

export const extraUsage = [
  { name: "AI voice calls", price: "₹10 / minute" },
  { name: "WhatsApp promotional messages", price: "₹1.50 each" },
  { name: "WhatsApp service & update messages", price: "₹0.30 each" },
];

export const addOns = [
  { name: "Meta ads management", price: "15% of ad spend · min ₹25,000 / month", href: "/services/meta-ads" },
  { name: "Video ads (reels)", price: "₹8,000 – ₹25,000 each", href: "/services/creatives" },
  { name: "Connect your CRM", price: "Zoho · HubSpot · Salesforce — ₹25,000 – ₹50,000 one-time", href: "/contact?interest=CRM%20integration" },
  { name: "Extra language or voice clone", price: "₹10,000 one-time", href: "/contact?interest=Extra%20language%20or%20voice" },
];

/** Comparison table rows for /pricing. `true` = included, `false` = not, string = value. */
export const comparison: { group: string; rows: { label: string; tip?: string; values: (boolean | string)[] }[] }[] = [
  {
    group: "Leads & calling",
    rows: [
      { label: "Leads per month", values: ["Up to 1,000", "Up to 3,000", "Up to 3,000"] },
      { label: "AI voice-call minutes", tip: "Extra minutes: ₹10 each.", values: ["1,500", "3,500", "3,500"] },
      { label: "Meta lead ads sync", tip: "Leads from Facebook & Instagram lead forms arrive in seconds.", values: [true, true, true] },
      { label: "Your own voice clone", tip: "Only with your written consent.", values: [true, true, true] },
      { label: "Languages", values: ["Telugu · Hindi · English", "Telugu · Hindi · English", "Telugu · Hindi · English"] },
      { label: "Call-back scheduling", values: [false, true, true] },
    ],
  },
  {
    group: "Follow-up & tracking",
    rows: [
      { label: "WhatsApp messages per month", values: ["3,000", "9,000", "9,000"] },
      { label: "Two-way WhatsApp chat", values: [false, true, true] },
      { label: "CRM & client dashboard", values: [true, true, true] },
      { label: "Weekly reports", values: [false, true, true] },
    ],
  },
  {
    group: "Growth",
    rows: [
      { label: "Meta ads management", tip: "Meta ad spend is paid separately by you.", values: [false, false, true] },
      { label: "Ad creatives per month", values: [false, false, "8"] },
      { label: "Video ads (reels) per month", values: [false, false, "4"] },
    ],
  },
  {
    group: "Setup",
    rows: [{ label: "One-time setup", tip: "50% off for our first 20 clients.", values: ["₹75,000", "₹1,00,000", "₹1,50,000"] }],
  },
];

export const billingFaq = [
  { q: "Is there a setup fee?", a: "Yes, a one-time fee covering onboarding, Meta and CRM connection, voice clone and scripts: ₹75,000 (Starter), ₹1,00,000 (Growth) or ₹1,50,000 (Full-Funnel). Our first 20 clients get 50% off setup." },
  { q: "Is GST included?", a: "No. All prices are exclusive of GST, which is added at the applicable rate." },
  { q: "Is there a minimum term?", a: "Yes, a minimum 3-month contract. If you pay annually in advance, you get 2 months free." },
  { q: "What if I go over my plan's limits?", a: "Extra usage is billed at ₹10 per voice-call minute, ₹1.50 per WhatsApp promotional message and ₹0.30 per WhatsApp service or update message." },
  { q: "Is Meta ad spend included in Full-Funnel?", a: "No. Your Meta ad spend is paid by you directly to Meta. Full-Funnel covers managing the ads and producing the creatives." },
  { q: "We need more than 3,000 leads a month.", a: `Our Enterprise plan starts at ₹2,50,000 a month and covers multiple branches, unlimited leads and custom software integrations.` },
];

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
