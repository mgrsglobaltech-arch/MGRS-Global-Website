/** Services — CLAUDE.md §2B and §7. Edit copy here. */
export type Service = {
  slug: string;
  name: string;
  short: string;
  eyebrow: string;
  title: string;
  lead: string;
  deliver: string[];
  processTitle: string;
  process: { name: string; text: string }[];
  modelsTitle: string;
  models: { name: string; text: string }[];
  stackTitle?: string;
  stack?: string[];
  metaTitle: string;
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "software-development",
    name: "Software & App Development",
    short: "Web apps, Android & iOS apps, custom business software, APIs and ongoing maintenance.",
    eyebrow: "Software & app development",
    title: "Software that fits how your business actually works.",
    lead:
      "Web apps, mobile apps and custom business software — designed, built, launched and supported by one team.",
    deliver: [
      "Web applications and customer portals",
      "Mobile apps for Android & iOS",
      "Custom business software and internal tools",
      "Marketing websites",
      "APIs & third-party integrations",
      "Maintenance, monitoring and support",
    ],
    processTitle: "How we build",
    process: [
      { name: "Discover", text: "We map your goals, users and constraints, and agree what success looks like." },
      { name: "Design", text: "Flows, wireframes and visual design you can click through before we build." },
      { name: "Build", text: "Short iterations with working software you can review every step of the way." },
      { name: "Test", text: "Functional, device and performance testing before anything reaches your users." },
      { name: "Launch", text: "Deployment, store submission where needed, and a smooth handover." },
      { name: "Support", text: "Fixes, updates and improvements once you're live." },
    ],
    modelsTitle: "Ways to work with us",
    models: [
      { name: "Fixed price", text: "A clear scope, timeline and cost — best for well-defined projects." },
      { name: "Monthly retainer", text: "Ongoing improvements and support with a predictable monthly budget." },
      { name: "Dedicated team", text: "Your own team of developers and designers working as an extension of yours." },
    ],
    stackTitle: "Technologies",
    stack: ["React / Next.js", "React Native / Flutter", "Node.js", "Python", "PostgreSQL", "Cloud (AWS / GCP)"],
    metaTitle: "Software & App Development — Web, Android & iOS",
    metaDescription:
      "Custom web apps, Android & iOS apps, business software, APIs and maintenance from MGRS Global in Hyderabad.",
  },
  {
    slug: "it-staffing",
    name: "IT Staffing & Consulting",
    short: "Contract, contract-to-hire, permanent placement, dedicated remote teams and tech consulting.",
    eyebrow: "IT staffing & consulting",
    title: "The right tech people, when you need them.",
    lead:
      "Contract staffing, contract-to-hire, permanent placement and dedicated remote teams — plus technology consulting to plan what to build next.",
    deliver: [
      "Contract staffing for short and long engagements",
      "Contract-to-hire",
      "Permanent placement",
      "Dedicated remote teams",
      "Technology consulting and architecture reviews",
    ],
    processTitle: "How hiring works",
    process: [
      { name: "Share requirement", text: "Tell us the role, skills, seniority, budget and start date." },
      { name: "Shortlist", text: "We screen and send you a focused shortlist of matching candidates." },
      { name: "Interview", text: "You interview and choose. We coordinate everything in between." },
      { name: "Onboard", text: "We handle paperwork and onboarding so they can start contributing fast." },
    ],
    modelsTitle: "Engagement models",
    models: [
      { name: "Contract", text: "Skilled professionals for a defined period, billed monthly." },
      { name: "Contract-to-hire", text: "Start on contract, convert to your payroll when you're sure." },
      { name: "Permanent", text: "We find and place full-time hires on your team." },
      { name: "Dedicated team", text: "A remote team that works only on your product." },
    ],
    stackTitle: "Roles we place",
    stack: ["Frontend developers", "Backend developers", "Mobile developers", "QA engineers", "DevOps / Cloud", "UI/UX designers"],
    metaTitle: "IT Staffing & Consulting — Contract, Permanent & Dedicated Teams",
    metaDescription:
      "Contract staffing, contract-to-hire, permanent placement, dedicated remote teams and technology consulting from MGRS Global.",
  },
  {
    slug: "meta-ads",
    name: "Meta Ads Management",
    short: "Facebook & Instagram lead campaigns, run by the team that also calls and follows up the leads.",
    eyebrow: "Growth · Meta ads management",
    title: "Ads that feed the pipeline, not just the dashboard.",
    lead:
      "We plan, launch and optimise your Facebook & Instagram lead campaigns — and because our AI calls every lead, we optimise for qualified leads, not just cheap form fills.",
    deliver: [
      "Campaign strategy and audience planning",
      "Lead form setup and CRM connection",
      "Campaign launch and daily optimisation",
      "A/B testing of audiences, offers and creatives",
      "Reporting tied to qualified leads, not just clicks",
    ],
    processTitle: "How it works",
    process: [
      { name: "Plan", text: "Offer, audiences, budget and lead form design." },
      { name: "Launch", text: "Campaigns go live, connected straight into the lead pipeline." },
      { name: "Learn", text: "Call outcomes show which ads bring real buyers." },
      { name: "Optimise", text: "Budget shifts toward the ads that produce qualified leads." },
    ],
    modelsTitle: "Pricing",
    models: [{ name: "Ads management", text: "15% of ad spend, minimum ₹25,000 a month. Included in the Full-Funnel plan. Ad spend is paid by you directly to Meta." }],
    metaTitle: "Meta Ads Management — Facebook & Instagram Lead Campaigns",
    metaDescription:
      "Facebook and Instagram lead ad campaigns managed by MGRS Global, optimised for qualified leads using AI call outcomes.",
  },
  {
    slug: "creatives",
    name: "Creatives & Video",
    short: "Ad creatives and short-form video built to stop the scroll and fill the lead form.",
    eyebrow: "Growth · Creatives & video",
    title: "Creatives made for the feed.",
    lead:
      "Static ads, carousels and short vertical videos for Facebook & Instagram — produced in packs and refreshed as you learn what converts.",
    deliver: [
      "Static and carousel ad creatives",
      "Short vertical videos for Reels and Stories",
      "Hooks, scripts and on-screen copy",
      "Variations for testing",
      "Regular refreshes to fight ad fatigue",
    ],
    processTitle: "How it works",
    process: [
      { name: "Brief", text: "Your offer, audience and brand guidelines." },
      { name: "Concepts", text: "Hooks and angles to test." },
      { name: "Produce", text: "Creatives and videos delivered as a pack." },
      { name: "Refresh", text: "New variations based on what performs." },
    ],
    modelsTitle: "Pricing",
    models: [{ name: "Video ads (reels)", text: "₹8,000 – ₹25,000 per video. The Full-Funnel plan includes 8 ad creatives and 4 reels every month." }],
    metaTitle: "Ad Creatives & Video for Facebook and Instagram",
    metaDescription:
      "Ad creatives and short-form video for Facebook & Instagram lead campaigns, produced by MGRS Global.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
