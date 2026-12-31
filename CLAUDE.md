# MGRS Global — Advanced Interactive Website (Claude Code build spec v2)

> Source of truth for this project. Logo reference: `brand/logo-reference.png`.
> Implementation notes for this repo are at the bottom (§14).

---

## 0. Build order

Build the MGRS Global website: a premium, highly interactive, dark-first marketing site with the AI Lead
Automation product as the hero offer and the IT services alongside it.

1. Scaffold: Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui; design tokens, fonts,
   `<Logo/>` component, layout, header, footer, page routes with placeholder sections.
2. Home page with every interactive section in §6 (pipeline hero, scroll story, call demo,
   WhatsApp simulator, live dashboard, ROI calculator, bento services, pricing, FAQ, CTA).
3. Product, Services, Pricing, About, Careers, Contact/Book-a-demo and legal pages.
4. Forms + integrations (Resend email, webhook to our CRM, Cal.com embed, WhatsApp button).
5. SEO, JSON-LD, OG images, sitemap, analytics, accessibility and performance pass.

Rules: never invent statistics, client names, testimonials, awards or certifications — use the
marked placeholders and label demo data as "Illustrative". Every animation must respect
prefers-reduced-motion and have a static fallback. Mobile-first. Target Lighthouse ≥ 90 on all four
scores with the 3D and heavy animation lazy-loaded. Run the build and fix all errors at the end of
each phase, then give Vercel deployment steps for mgrsglobal.com.

---

## 1. Company facts (use exactly)

| Item | Value |
|---|---|
| Company | **MGRS Global** |
| What we are | IT company — AI lead automation product, software & app development, IT staffing & consulting |
| Founder & CEO | **Singam Anil** |
| Phone / WhatsApp | **+91 90190 86169** (`tel:+919019086169`, `https://wa.me/919019086169`) |
| Email | **singamanil@mgrsglobal.com** |
| Website | **https://www.mgrsglobal.com** |
| Office | **Innov8 Pranava Business Park, 7th Floor, Kondapur, Hyderabad, Telangana 500084, India** |
| Short address | Kondapur, Hyderabad |
| Founded | 2020 |
| Clients | Startups · SMBs · Enterprises · International clients; product especially for businesses running Meta (Facebook/Instagram) lead ads |

---

## 2. What we sell (site information architecture)

### A. Flagship product — AI Lead Automation
Product name: **[TBC — working name "MGRS LeadFlow"]**

The flow (this is the story the whole site tells):
1. **Capture** — leads from Meta (Facebook & Instagram) lead ads flow into the CRM instantly.
2. **Call** — an **AI voice agent, speaking in the client's own cloned voice**, calls each lead to qualify them (interest, budget, timeline, best time to talk).
3. **Follow up** — **WhatsApp automation** sends the right follow-up messages, reminders, brochures and booking links.
4. **Track** — everything appears on a **client dashboard**: leads, calls, outcomes, qualified leads, conversions.
5. **Grow** (add-ons) — we also run the **Meta ad campaigns** and create the **ad creatives & videos** that feed the system.

Positioning line: **Every lead called, qualified and followed up — automatically.**
Supporting line: Your ads bring in leads. Our AI calls them in your voice, follows up on WhatsApp, and shows you exactly who's ready to buy.

Launch status: launching **[TBC — around January 2027]**. Until launch, the product CTA is **"Join the early-access list / Book a demo"**.

### B. Services
- **Software & App Development** — web apps, mobile apps (Android & iOS), custom business software, websites, APIs & integrations, maintenance.
- **IT Staffing & Consulting** — contract staffing, contract-to-hire, permanent placement, dedicated remote teams, technology consulting.
- **Growth services (with the product)** — Meta ad campaign management · ad creatives & video content.

---

## 3. Brand system (match `brand/logo-reference.png` exactly)

### Logo — "Signal"
- **mgrs** — Plus Jakarta Sans 800, **all lowercase**, letter-spacing `-0.05em`, line-height `0.82`.
- Followed by a **solid orange diamond** (square rotated 45°): size ≈ 0.19 × font-size, gap ≈ 0.1 × font-size, bottom on the baseline.
- Optional **GLOBAL** beneath: 600 weight, ≈ 0.144 × font-size, letter-spacing `0.62em` (+ `margin-left: 0.62em` for optical centring), top gap ≈ 0.17 × font-size.
- Versions: full (mgrs◆ + GLOBAL) · compact (mgrs◆) for nav · monogram **m◆** white on Ink rounded square (app icon / social) · favicon = **black diamond on orange rounded square**.
- Never: capitals in the wordmark, gradients, outlines, shadows, recolouring the diamond, placing on busy images. In running text the company name is "MGRS Global".

### Colour tokens (dark-first site)
| Token | Hex | Use |
|---|---|---|
| `ink` | `#0A0A0B` | Main background |
| `ink-2` | `#121214` | Raised surfaces, cards on dark |
| `ink-3` | `#1C1C1F` | Borders/hover on dark |
| `line-dark` | `#2A2A2D` | Hairlines on dark |
| `signal` | `#FF4F1F` | Diamond, primary CTAs, highlights, chart accent |
| `signal-soft` | `rgba(255,79,31,0.12)` | Glows, selected states |
| `paper` | `#F4F4F2` | Light sections |
| `white` | `#FFFFFF` | Text on dark, cards on light |
| `muted-dark` | `#D6D6D2` | Body text on dark |
| `muted-dark-2` | `#A8A8A3` | Secondary text on dark |
| `muted` | `#55554F` | Secondary text on light |
| `whatsapp` | `#25D366` | Only inside the WhatsApp simulator UI |

Accessibility: orange is **not** body text on white; on dark it's fine. Primary button = orange background + Ink text. All text ≥ 4.5:1.

### Type
Plus Jakarta Sans only (400–800) via `next/font`. Monospace for dashboard numbers/transcripts: **JetBrains Mono**.
H1 `clamp(48px, 8vw, 112px)` 800, -0.045em, line-height 0.95 · H2 `clamp(34px, 4.5vw, 60px)` 800, -0.03em · eyebrow 13–14px uppercase 700, 0.2em · body 17–20px, line-height 1.6.

### Signature visual language
- The **diamond** is the hero motif: bullets, section markers, loaders, cursor, 3D object, chart markers, dividers.
- **Dark, cinematic, premium**: deep black, a single orange light source (soft radial glow behind key elements), fine grid/noise texture at 3–4% opacity, glassy cards (`backdrop-blur`, 1px `line-dark` border).
- No stock photos of handshakes, no globes, no circuit boards, no robots. Visuals = real product UI (dashboard, call screen, WhatsApp chat) rendered as components.

---

## 4. Tech stack

- **Next.js 15** App Router, TypeScript, React Server Components by default; client components only for interactive pieces.
- **Tailwind CSS v4** with the tokens above; **shadcn/ui** (Radix) for accordion, dialog, tabs, tooltip, command, sheet.
- **Motion** (Framer Motion) for component animation; **GSAP + ScrollTrigger** for the pinned scroll story; **Lenis** for smooth scrolling (disabled under reduced motion).
- **React Three Fiber + drei** for one 3D hero element only — **dynamically imported, client-only, paused when off-screen**, with a static SVG fallback on low-power devices / reduced motion / no WebGL.
- **Recharts** (or visx) for dashboard charts; **lucide-react** icons.
- **Content** in typed files under `/content` (services, pricing, FAQ, jobs) so non-developers can edit text.
- **Forms:** React Hook Form + Zod; server actions → **Resend** email to singamanil@mgrsglobal.com **and** POST to a webhook `CRM_WEBHOOK_URL` (env var) so website leads enter our own CRM. Honeypot + Cloudflare Turnstile.
- **Booking:** Cal.com embed (`NEXT_PUBLIC_CAL_LINK`, placeholder until provided).
- **Analytics:** GA4 or Plausible + Meta Pixel (env-driven, loaded after consent).
- **Hosting:** Vercel; `www.mgrsglobal.com` canonical, apex redirects.

---

## 5. Global UI & interactions

- **Header:** compact logo · Product · Services · Pricing · About · Careers · **Book a demo** (orange pill). Transparent over the hero, turns into a blurred glass bar on scroll. Mobile: full-screen sheet menu with staggered links.
- **Command palette** (⌘K / Ctrl K, plus a search icon): jump to any page/section, "Book a demo", "WhatsApp us", "Calculate ROI".
- **Custom cursor (desktop only):** small orange diamond that grows over links/buttons; native cursor on touch and reduced motion.
- **Magnetic buttons** on primary CTAs; subtle tilt + spotlight-follow on cards.
- **Scroll progress** hairline in orange at the top.
- **Section reveals:** fade + 16px rise, staggered children; numbers count up when visible.
- **Floating WhatsApp button** (bottom-right) with a hover label "Chat on WhatsApp".
- **Page transitions:** quick fade/slide between routes.
- **Footer:** full logo with GLOBAL, tagline, sitemap, address, email, phone, socials **[TBC]**, "© <current year> MGRS Global · Est. 2020".
- **404:** big rotating diamond, "This page took a wrong turn", link home.

---

## 6. Home page — section by section

### 6.1 Hero — "The Lead Pipeline"
- Eyebrow: `AI LEAD AUTOMATION · SOFTWARE · IT TALENT`
- H1: **Every lead called, qualified and followed up — automatically.**
- Sub: Your ads bring in leads. Our AI calls them in your voice, follows up on WhatsApp, and shows you exactly who's ready to buy.
- CTAs: **Book a demo** (primary) · **See how it works** (scrolls to 6.2)
- Small line under CTAs: "Also building software and teams for growing businesses →" (links to Services)
- **Visual:** a live animated pipeline. Lead cards ("New lead · Instagram ad") drop in → slide into a CRM column → an **AI call pill** shows a pulsing waveform and "Calling… Qualified ✓" → a **WhatsApp bubble** pops out ("Hi Priya, here's the brochure you asked for") → a dashboard counter ticks up. Loops every ~6s with randomised sample names/cities. Behind it, a **slowly rotating 3D glass diamond** with an orange inner glow that subtly follows the mouse.
- All sample data labelled small: "Illustrative".

### 6.2 Scroll story — "From ad click to customer" (pinned, 5 steps)
Pinned section; as the user scrolls, a vertical stepper on the left advances and the mock on the right morphs:
1. **Capture** — Meta lead form → card appears in CRM within seconds.
2. **Call** — AI voice agent rings the lead; live transcript types out.
3. **Qualify** — answers become tags: Budget ✓ · Timeline ✓ · Interested ✓ → lead score bar fills.
4. **Follow up** — WhatsApp sequence plays (message, brochure PDF, booking link).
5. **Close** — dashboard shows the lead moved to "Ready for sales call"; your team gets notified.
Mobile: becomes a swipeable horizontal step carousel (no pinning).

### 6.3 Hear the AI agent — interactive call demo
- Phone-call card with play button, animated waveform (Web Audio analyser), live-highlighted transcript synced to timestamps, outcome card at the end.
- Scenarios: **Real estate enquiry · Education/admissions · Clinic appointment** **[TBC]**.
- Language toggle: **English · Telugu · Hindi** **[TBC]**.
- Audio files: `/public/audio/demo-*.mp3` **[placeholder — label "Demo voice"]**.
- Note: "In production, the agent speaks in your own cloned voice — only with your consent."

### 6.4 WhatsApp follow-up simulator
- WhatsApp-style chat built in HTML/CSS (no WhatsApp logo; green only for bubbles/ticks).
- Quick-reply chips ("Send me details", "Call me tomorrow", "What's the price?") → automated replies with typing indicators.
- Side panel lists the automation rules being triggered ("If no answer → WhatsApp in 2 min").

### 6.5 Live dashboard preview
KPI tiles (Leads, Calls made, Connected, Qualified, Booked) with count-up, line chart of leads per day, funnel, lead table with status chips, filter by date range and campaign, tabs Overview / Calls / Campaigns. Labelled "Illustrative".

### 6.6 ROI calculator
Inputs: monthly ad spend, leads per month, % reached today, % of reached that convert, average deal value; assumption: % reached with AI calling (default **[TBC]**).
Outputs: extra leads reached, extra customers, extra revenue per month, cost per qualified lead before vs after. Formula on hover; disclaimer "Estimates based on the numbers you enter. Actual results vary." CTA "Get a personalised plan →" prefills contact form. Currency toggle ₹ / $.

### 6.7 Everything we do — bento grid
AI Lead Automation (large) · Meta Ads Management · Creatives & Video **[placeholder]** · Software & App Development · IT Staffing · Tech Consulting. Each links to its page.

### 6.8 Who it's for
Industry tabs **[TBC — Real estate · Education · Healthcare & clinics · Automobile dealers · Interiors · Local services]**; each shows the AI's typical question and follow-up.

### 6.9 Pricing preview
3 plan cards from `/content/pricing.ts`, monthly/annual toggle, "Most popular" middle plan, setup fee line, add-ons. CTA Book a demo. Link "Compare all features →".

### 6.10 Why MGRS Global
One partner for leads, software and talent · Built in Hyderabad, serving India and abroad · Clear pricing, no long lock-ins **[TBC]** · Direct access to the founding team.

### 6.11 Trust & compliance strip
"Calls only to leads who opted in through your ad forms · Voice cloned only with your written consent · WhatsApp via the official WhatsApp Business API · Your data stays yours." **[Confirm before launch; no certifications.]**

### 6.12 FAQ (accordion + FAQPage JSON-LD)
See `/content/faq.ts`.

### 6.13 Final CTA (orange band)
**Stop losing leads you already paid for.** · Book a demo (Ink) · Chat on WhatsApp (outline). Diamond pattern parallax.

---

## 7. Other pages
- `/product` — feature breakdown, integrations **[TBC]**, reused demos, setup timeline **[TBC]**, security & consent, pricing, FAQ, Early-access badge.
- `/pricing` — plans, comparison table, toggle, add-ons, billing FAQ, Enterprise.
- `/services`, `/services/software-development`, `/services/it-staffing`, `/services/meta-ads`, `/services/creatives`.
- `/about` — story, mission **[TBC]**, values (Clarity · Ownership · Speed · Long-term partnership), Singam Anil Founder & CEO **[photo/bio TBC]**, map.
- `/careers` — MBA Sales & Growth internship **[confirm]**, jobs from `/content/jobs.ts`, application form with CV upload.
- `/contact` + `/demo` — form, Cal.com, contact card, map, ROI prefill.
- Legal: `/privacy-policy`, `/terms`, `/cookie-policy` + consent banner **[lawyer review: DPDP Act 2023, TRAI, WhatsApp Business policy]**.

## 8. Motion & performance
LCP < 2.0s, CLS < 0.05, first-load JS < 200 KB gz; 3D/GSAP/demos lazy. 3D DPR ≤ 1.5, pause off-screen, SVG fallback. Transform/opacity only, 200–600ms, `cubic-bezier(0.22, 1, 0.36, 1)`. Reduced motion disables Lenis, pinning, parallax, autoplay.

## 9. SEO
Per-page metadata, `next/og` images, JSON-LD (Organization, LocalBusiness, SoftwareApplication, Service, FAQPage, JobPosting, BreadcrumbList), sitemap, robots, canonical.

## 10. Accessibility
Landmarks, one H1, skip link, orange 2px focus rings, keyboard-operable demos, transcripts, announced form errors, 200% zoom.

## 12. TBC list
Pricing table · product name · launch date · languages · industries · time-to-first-call · CRM/integrations · setup time · demo recordings · founder photo & bio · socials · CIN/GST · Cal.com link · Resend key & domain · CRM webhook URL · tech stack & roles · internship details.
**Do not add until real:** client logos, testimonials, case studies, results numbers, awards, certifications.

## 13. Definition of done
`next build` passes clean; every interactive section works with mouse/touch/keyboard and reduced motion; Lighthouse ≥ 90 mobile on Home and Product; forms deliver to email + CRM webhook with spam protection; brand matches the reference; all placeholders marked `[TBC]`.

---

## 14. Implementation notes (this repo)
- shadcn/ui CLI couldn't reach its registry from the build environment, so `components/ui/*` are hand-written shadcn-style wrappers over Radix packages (same API shape).
- Editable copy lives in `content/*.ts`. Anything unconfirmed carries `[TBC]` in content and is listed in `content/tbc.ts`.
