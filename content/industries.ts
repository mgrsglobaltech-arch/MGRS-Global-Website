/** Who it's for — CLAUDE.md §6.8. Sample scripts and leads only — every place this renders carries an "Illustrative" label. */
export type Industry = {
  id: string;
  name: string;
  question: string;
  followUp: string;
  /** Sample lead used in the home "live call flow". */
  lead: { name: string; source: "Instagram ad" | "Facebook ad"; campaign: string; city: string };
  reply: string;
  tags: string[];
  score: number;
  outcome: string;
};

export const industries: Industry[] = [
  {
    id: "real-estate",
    name: "Real estate",
    question: "Are you looking for a 2 BHK or 3 BHK, and are you planning to buy in the next three months?",
    followUp: "Here's the floor plan and price sheet for the project. Would Saturday at 11 AM work for a site visit?",
    lead: { name: "Priya S.", source: "Instagram ad", campaign: "Kondapur 3 BHK launch", city: "Hyderabad" },
    reply: "3 BHK, for my family. Budget around 1.2 crore, in the next two or three months.",
    tags: ["3 BHK", "₹1.2 Cr", "< 3 months"],
    score: 92,
    outcome: "Site visit · Sat 11 AM",
  },
  {
    id: "education",
    name: "Education",
    question: "Which course are you interested in, and when would you like to start?",
    followUp: "Here's the course brochure and fee structure. Want me to book a counselling call with our admissions team?",
    lead: { name: "Riya K.", source: "Facebook ad", campaign: "Data science weekend batch", city: "Bengaluru" },
    reply: "Data science. I work on weekdays, so the weekend batch — from next month.",
    tags: ["Data science", "Weekend", "Next month"],
    score: 84,
    outcome: "Counselling call · Mon 6 PM",
  },
  {
    id: "healthcare",
    name: "Healthcare & clinics",
    question: "What would you like to consult the doctor about, and which day suits you best?",
    followUp: "Your appointment request is noted. Here's the clinic location — reply YES to confirm Tuesday, 5:30 PM.",
    lead: { name: "Sneha P.", source: "Instagram ad", campaign: "Skin clinic consultation", city: "Vijayawada" },
    reply: "A skin allergy, it's been a week. Tuesday evening works for me.",
    tags: ["Dermatology", "Tue evening", "New patient"],
    score: 88,
    outcome: "Appointment · Tue 5:30 PM",
  },
  {
    id: "auto",
    name: "Automobile dealers",
    question: "Which model are you considering, and would you like to book a test drive?",
    followUp: "Here's the on-road price for your city. Shall I schedule a test drive this weekend?",
    lead: { name: "Arjun V.", source: "Facebook ad", campaign: "Compact SUV launch", city: "Warangal" },
    reply: "The compact SUV, automatic. I can come for a test drive on Sunday morning.",
    tags: ["Compact SUV", "Automatic", "This week"],
    score: 79,
    outcome: "Test drive · Sun 10 AM",
  },
  {
    id: "interiors",
    name: "Interiors",
    question: "Is this for a new home or a renovation, and what's your approximate budget?",
    followUp: "Here are a few recent designs in your budget range. Can our designer visit on Thursday?",
    lead: { name: "Divya R.", source: "Instagram ad", campaign: "Modular kitchen designs", city: "Hyderabad" },
    reply: "New 3 BHK flat, possession next month. Around 8 lakh for the kitchen and wardrobes.",
    tags: ["New home", "₹8 L", "Next month"],
    score: 86,
    outcome: "Designer visit · Thu 4 PM",
  },
  {
    id: "local",
    name: "Local services",
    question: "What service do you need, and when should we come over?",
    followUp: "Thanks! Here's the price list. Reply with a time and we'll confirm your slot.",
    lead: { name: "Karthik M.", source: "Facebook ad", campaign: "AC service & repair", city: "Chennai" },
    reply: "My split AC isn't cooling. Tomorrow morning would be best.",
    tags: ["AC repair", "Split AC", "Tomorrow"],
    score: 90,
    outcome: "Technician · Tomorrow 9 AM",
  },
];
