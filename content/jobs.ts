/**
 * Careers — CLAUDE.md §7. Set `confirmed: true` only once details are approved;
 * unconfirmed roles are shown with a [TBC] tag and excluded from JobPosting structured data.
 */
export type Job = {
  id: string;
  title: string;
  type: "Internship" | "Full-time" | "Contract";
  location: string;
  start: string;
  duration?: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  confirmed: boolean;
  /** Set false to hide a role from the site entirely. */
  published: boolean;
  datePosted: string; // ISO date
};

export const jobs: Job[] = [
  {
    id: "sales-growth-intern",
    title: "Sales & Growth Internship (MBA)",
    type: "Internship",
    location: "Hyderabad (Kondapur office)",
    start: "February 2027",
    duration: "15 weeks",
    summary:
      "Work directly with the founding team to take our AI lead automation product to market — from researching target industries to running demos and onboarding early clients.",
    responsibilities: [
      "Research target industries and build lead lists",
      "Run outreach and book product demos",
      "Support demos and client onboarding",
      "Track pipeline and report on what's working",
    ],
    requirements: [
      "Pursuing an MBA (sales, marketing or strategy)",
      "Clear spoken and written English; Telugu or Hindi is a plus",
      "Curious about AI and how businesses grow",
    ],
    confirmed: false, // [TBC — confirm details and whether to publish]
    published: true,
    datePosted: "2026-12-01",
  },
];

export const culture = [
  { title: "Small team, real ownership", text: "You'll own outcomes from day one and work directly with the founder." },
  { title: "Build what's next", text: "AI voice agents, automation and modern software — not maintenance of legacy systems." },
  { title: "Learn fast", text: "Short feedback loops, real clients and a team that shares what it knows." },
];
