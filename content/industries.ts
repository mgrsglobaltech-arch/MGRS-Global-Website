/** Who it's for — CLAUDE.md §6.8. [TBC — confirm target industries.] Sample scripts only. */
export const industries = [
  {
    id: "real-estate",
    name: "Real estate",
    question: "Are you looking for a 2 BHK or 3 BHK, and are you planning to buy in the next three months?",
    followUp: "Here's the floor plan and price sheet for the project. Would Saturday at 11 AM work for a site visit?",
  },
  {
    id: "education",
    name: "Education",
    question: "Which course are you interested in, and when would you like to start?",
    followUp: "Here's the course brochure and fee structure. Want me to book a counselling call with our admissions team?",
  },
  {
    id: "healthcare",
    name: "Healthcare & clinics",
    question: "What would you like to consult the doctor about, and which day suits you best?",
    followUp: "Your appointment request is noted. Here's the clinic location — reply YES to confirm Tuesday, 5:30 PM.",
  },
  {
    id: "auto",
    name: "Automobile dealers",
    question: "Which model are you considering, and would you like to book a test drive?",
    followUp: "Here's the on-road price for your city. Shall I schedule a test drive this weekend?",
  },
  {
    id: "interiors",
    name: "Interiors",
    question: "Is this for a new home or a renovation, and what's your approximate budget?",
    followUp: "Here are a few recent designs in your budget range. Can our designer visit on Thursday?",
  },
  {
    id: "local",
    name: "Local services",
    question: "What service do you need, and when should we come over?",
    followUp: "Thanks! Here's the price list. Reply with a time and we'll confirm your slot.",
  },
] as const;
