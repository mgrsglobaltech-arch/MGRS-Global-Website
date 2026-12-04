/**
 * Register of everything still marked [TBC] on the site (CLAUDE.md §12).
 * Not rendered anywhere, and <Tbc/> renders nothing on the live site — this is the internal checklist.
 * When an item is confirmed, update the file(s) listed and delete the entry here.
 *
 * Never add until real: client logos, testimonials, case studies, results numbers,
 * awards, certifications.
 */
export type TbcItem = { item: string; where: string[]; note?: string };

export const tbc: TbcItem[] = [
  // Product
  { item: "Product name (working name \"MGRS LeadFlow\")", where: ["content/site.ts → product.name / nameTbc"] },
  { item: "Demo call recordings", where: ["public/audio/demo-<scenario>-<lang>.mp3", "content/demo-data.ts → availableAudio"], note: "Transcripts play silently until files are added and listed." },
  { item: "Demo scenarios (real estate · education · clinic)", where: ["content/demo-data.ts"] },
  { item: "Target industries and their sample questions", where: ["content/industries.ts"] },
  { item: "Setup time", where: ["content/product.ts → setupDays"] },
  { item: "ROI calculator default: % of leads reached with AI calling", where: ["components/sections/RoiCalculator.tsx → DEFAULT_AI_REACH"], note: "Currently 90 — needs a defensible figure." },

  // Pricing

  // Company
  { item: "Social profile URLs", where: ["content/site.ts → socials"], note: "Hidden until set; also feeds Organization sameAs." },
  { item: "Exact office map coordinates", where: ["lib/seo.ts → localBusinessLd geo"], note: "Approximate Kondapur coordinates in use." },
  { item: "Tech stack and roles offered (IT staffing / development)", where: ["content/services.ts"] },
  { item: "Trust & compliance statements", where: ["components/sections/WhyTrust.tsx"], note: "Confirm before launch; no certifications." },

  // Careers
  { item: "MBA Sales & Growth internship details (stipend, duration, location, start)", where: ["content/jobs.ts"], note: "confirmed: false → no JobPosting JSON-LD until confirmed." },

  // Legal
  { item: "Lawyer review of the filled-in legal text (grievance officer, processors, retention periods)", where: ["app/privacy-policy/page.tsx", "app/terms/page.tsx"] },
  { item: "Privacy policy, terms and cookie policy — final lawyer sign-off (DPDP Act 2023, TRAI, WhatsApp Business policy)", where: ["app/privacy-policy/page.tsx", "app/terms/page.tsx", "app/cookie-policy/page.tsx"], note: "Includes grievance officer name/contact, processors list and retention periods." },

  // Integrations (environment variables — see .env.example)
  { item: "Cal.com booking link", where: ["NEXT_PUBLIC_CAL_LINK"] },
  { item: "Resend API key and verified sending domain", where: ["RESEND_API_KEY", "RESEND_FROM"] },
  { item: "CRM webhook URL and secret", where: ["CRM_WEBHOOK_URL", "CRM_WEBHOOK_SECRET"] },
  { item: "Cloudflare Turnstile keys", where: ["NEXT_PUBLIC_TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY"] },
  { item: "Analytics IDs (GA4 or Plausible, Meta Pixel)", where: ["NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_PLAUSIBLE_DOMAIN", "NEXT_PUBLIC_META_PIXEL_ID"] },
];
