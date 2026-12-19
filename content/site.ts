/**
 * Company facts — CLAUDE.md §1. Edit here; used site-wide.
 * Anything marked TBC is a placeholder until confirmed.
 */
export const site = {
  name: "MGRS Global",
  url: "https://www.mgrsglobal.com",
  founded: 2026,
  gstin: "36DQMPS4107K1ZD",
  founder: { name: "Singam Anil", role: "Founder & CEO" },
  tagline: "AI lead automation, software and IT talent for growing businesses.",
  positioning: "Every lead called, qualified and followed up — automatically.",
  supporting:
    "Your ads bring in leads. Our AI calls them in your voice, follows up on WhatsApp, and shows you exactly who's ready to buy.",
  phone: { display: "+91 90190 86169", tel: "tel:+919019086169" },
  whatsapp: "https://wa.me/919019086169",
  email: "singamanil@mgrsglobal.com",
  address: {
    line1: "Innov8 Pranava Business Park, 7th Floor",
    line2: "Kondapur, Hyderabad, Telangana 500084",
    country: "India",
    short: "Kondapur, Hyderabad",
    street: "Innov8 Pranava Business Park, 7th Floor, Kondapur",
    locality: "Hyderabad",
    region: "Telangana",
    postalCode: "500084",
    countryCode: "IN",
    mapQuery: "Innov8 Pranava Business Park, Kondapur, Hyderabad",
  },
  product: {
    name: "MGRS LeadFlow", // working name — not shown on the site while nameTbc is true
    nameTbc: true,
    launch: "January 2027",
    status: "Early access",
  },
  // Add real profile URLs; empty strings are hidden in the UI.
  socials: {
    linkedin: "",
    instagram: "",
  },
  calLink: process.env.NEXT_PUBLIC_CAL_LINK ?? "",
} as const;

export const nav = [
  { href: "/product", label: "Product" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
] as const;

export const footerNav = [
  {
    title: "Product",
    links: [
      { href: "/product", label: "AI Lead Automation" },
      { href: "/solutions/ai-voice-agent", label: "AI voice agent" },
      { href: "/solutions/ai-voice-agent-telugu", label: "AI calling in Telugu" },
      { href: "/solutions/ai-voice-agent-hindi", label: "AI calling in Hindi" },
      { href: "/solutions/whatsapp-lead-automation", label: "WhatsApp automation" },
      { href: "/solutions/meta-lead-ads-automation", label: "Meta lead ads automation" },
      { href: "/pricing", label: "Pricing" },
      { href: "/demo", label: "Book a demo" },
    ],
  },
  {
    title: "Industries",
    links: [
      { href: "/industries/real-estate", label: "Real estate" },
      { href: "/industries/education", label: "Education" },
      { href: "/industries/healthcare", label: "Clinics & healthcare" },
      { href: "/industries/automobile-dealers", label: "Automobile dealers" },
      { href: "/industries/interiors", label: "Interiors" },
      { href: "/industries/local-services", label: "Local services" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/services/software-development", label: "Software & apps" },
      { href: "/services/it-staffing", label: "IT staffing & consulting" },
      { href: "/services/meta-ads", label: "Meta ads management" },
      { href: "/services/creatives", label: "Creatives & video" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/guides", label: "Guides" },
      { href: "/careers", label: "Careers" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy policy" },
      { href: "/terms", label: "Terms" },
      { href: "/cookie-policy", label: "Cookie policy" },
    ],
  },
] as const;
