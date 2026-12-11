/**
 * Keyword landing pages, industry pages and guides.
 * Plain-language copy aimed at what people actually search for — no invented statistics.
 */

type QA = { q: string; a: string };

export type Solution = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  title: string;
  lead: string;
  points: { title: string; text: string }[];
  stepsTitle: string;
  steps: { name: string; text: string }[];
  faq: QA[];
};

export const solutions: Solution[] = [
  {
    slug: "ai-voice-agent",
    metaTitle: "AI Voice Agent for Lead Calling — Telugu & Hindi",
    metaDescription:
      "An AI calling agent that phones every new lead in seconds, asks your qualifying questions in Telugu, Hindi or English, and books the hot ones for your sales team.",
    keywords: [
      "AI voice agent",
      "AI calling agent India",
      "AI voice agent for lead qualification",
      "AI telecaller",
      "AI voice agent Telugu",
      "AI voice agent Hindi",
      "voice AI for sales calls",
      "automated lead calling",
    ],
    eyebrow: "AI voice agent",
    title: "An AI voice agent that calls every lead — in your voice.",
    lead:
      "New lead from your ad? Our AI agent calls them within seconds, asks your qualifying questions in Telugu, Hindi or English, and tells your team who is ready to buy.",
    points: [
      { title: "Calls in seconds, 24×7", text: "Every lead is called right after they fill your form — nights, weekends and holidays included." },
      { title: "Speaks your customer's language", text: "Telugu, Hindi and English are included. Tamil, Kannada and more are available as add-ons." },
      { title: "Your own cloned voice", text: "With your written consent, the agent speaks in your voice, so leads hear your brand, not a robot." },
      { title: "Asks your questions", text: "Interest, budget, timeline, location, best time to talk — the script is written with you." },
      { title: "Scores and tags every lead", text: "Answers become tags and a score, so your team calls hot leads first and nurtures the rest." },
      { title: "Hands off to WhatsApp and your team", text: "Brochures and booking links go out on WhatsApp, and your sales team is alerted instantly." },
    ],
    stepsTitle: "How the AI calling agent works.",
    steps: [
      { name: "Lead arrives", text: "A lead fills your Facebook or Instagram form and lands in the CRM." },
      { name: "AI calls", text: "The agent rings the lead within seconds and introduces your business." },
      { name: "Qualifies", text: "It asks your questions and listens to the answers in the lead's language." },
      { name: "Follows up", text: "WhatsApp sends the brochure, price sheet or booking link." },
      { name: "Hands over", text: "Hot leads are flagged on the dashboard and your team is notified." },
    ],
    faq: [
      { q: "What is an AI voice agent?", a: "An AI voice agent is software that makes and holds phone calls in natural speech. Ours calls the leads from your ads, asks your qualifying questions, understands the answers and records the outcome in your CRM." },
      { q: "Can the AI calling agent speak Telugu and Hindi?", a: "Yes. Telugu, Hindi and English are included in every plan, and the agent can switch to the language the lead is comfortable with. Tamil, Kannada and other languages can be added." },
      { q: "Is an AI voice agent cheaper than a telecaller?", a: "It usually costs less per call, works 24×7 and calls every lead within seconds. Most teams keep their sales staff and let the AI handle first calls, so people spend their time on leads that are ready to buy." },
      { q: "Is it legal to call leads with AI in India?", a: "We only call people who submitted your ad form and agreed to be contacted, and we follow TRAI and WhatsApp Business rules. Your voice is cloned only with your written consent." },
    ],
  },
  {
    slug: "whatsapp-lead-automation",
    metaTitle: "WhatsApp Lead Follow-up Automation",
    metaDescription:
      "Automatic WhatsApp follow-ups for every lead: brochures, price sheets, reminders and booking links, triggered by what the lead said on the AI call.",
    keywords: [
      "WhatsApp automation for leads",
      "WhatsApp follow-up automation",
      "WhatsApp Business API automation",
      "WhatsApp lead nurturing",
      "automated WhatsApp messages for sales",
    ],
    eyebrow: "WhatsApp automation",
    title: "WhatsApp follow-ups that never forget a lead.",
    lead:
      "The right message at the right time — sent automatically through the official WhatsApp Business API, based on what each lead told our AI agent.",
    points: [
      { title: "Brochures and price sheets", text: "Send the exact document a lead asked for, seconds after the call." },
      { title: "Booking links and reminders", text: "Site visits, test drives, counselling calls and appointments — booked and reminded." },
      { title: "Missed-call follow-up", text: "No answer? A WhatsApp message goes out and the AI tries again at a better time." },
      { title: "Two-way chat", text: "Leads can reply with questions; quick replies handle the common ones and your team sees the rest." },
      { title: "Official API only", text: "Messages go through the WhatsApp Business API and follow its message policies." },
      { title: "Everything on one dashboard", text: "See which messages were delivered, read and answered for every lead." },
    ],
    stepsTitle: "How WhatsApp follow-up works.",
    steps: [
      { name: "Call ends", text: "The AI agent records what the lead wants." },
      { name: "Rule triggers", text: "A matching rule picks the right message — brochure, price, booking link." },
      { name: "Message sent", text: "WhatsApp delivers it within seconds, with your business name." },
      { name: "Reminders", text: "Gentle reminders go out before visits and appointments." },
      { name: "Your team", text: "Replies that need a person are passed to your sales team." },
    ],
    faq: [
      { q: "Do I need a WhatsApp Business API account?", a: "Yes, follow-ups use the official WhatsApp Business API. We help you set it up during onboarding." },
      { q: "How many WhatsApp messages are included?", a: "Starter includes 3,000 messages a month and Growth includes 9,000. Extra messages are billed at ₹1.50 per promotional message and ₹0.30 per service or update message." },
      { q: "Can I write my own WhatsApp messages?", a: "Yes. We write the follow-up sequence with you, and you can change it any time." },
    ],
  },
  {
    slug: "meta-lead-ads-automation",
    metaTitle: "Meta Lead Ads Automation — Call Every Lead",
    metaDescription:
      "Connect your Facebook and Instagram lead ads to an AI agent that calls, qualifies and follows up every lead automatically — so no paid lead goes cold.",
    keywords: [
      "Facebook lead ads automation",
      "Instagram lead ads follow up",
      "Meta lead ads CRM",
      "lead ads to CRM",
      "how to follow up Facebook leads",
      "lead qualification automation",
    ],
    eyebrow: "Meta lead ads automation",
    title: "Every Facebook and Instagram lead, called and qualified.",
    lead:
      "Your ads bring in leads. We make sure each one gets a call in seconds, a WhatsApp follow-up and a clear status on your dashboard.",
    points: [
      { title: "Instant lead sync", text: "Leads from your Meta lead forms reach the CRM within seconds — no CSV downloads." },
      { title: "Speed to lead", text: "The AI calls while the lead still remembers your ad, not two days later." },
      { title: "Filter out junk leads", text: "Wrong numbers, students and window-shoppers are tagged so your team skips them." },
      { title: "See cost per qualified lead", text: "Know which campaign brings buyers, not just form fills." },
      { title: "We can run the ads too", text: "Our team manages your Meta campaigns and creates the ad creatives and reels." },
      { title: "Works with your CRM", text: "Use our built-in CRM or connect Zoho, HubSpot or Salesforce." },
    ],
    stepsTitle: "From ad click to customer.",
    steps: [
      { name: "Capture", text: "Meta lead form → CRM in seconds." },
      { name: "Call", text: "AI voice agent rings the lead." },
      { name: "Qualify", text: "Budget, timeline and interest become tags and a score." },
      { name: "Follow up", text: "WhatsApp sends details and booking links." },
      { name: "Close", text: "Your team gets the ready-to-buy leads." },
    ],
    faq: [
      { q: "Why do Facebook lead ads give low-quality leads?", a: "Lead forms are quick to submit, so many people fill them casually. Calling every lead fast and asking a few qualifying questions separates real buyers from casual clicks." },
      { q: "How fast should I call a Facebook lead?", a: "As fast as possible — ideally within minutes, while the person still remembers your ad. Our AI agent calls within seconds of the form being submitted." },
      { q: "Do you also manage Meta ad campaigns?", a: "Yes. Meta ads management is included in the Full-Funnel plan and available as an add-on." },
    ],
  },
];

export type IndustryPage = {
  slug: string;
  industryId: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  title: string;
  lead: string;
  problems: string[];
  questions: string[];
  followUps: string[];
  faq: QA[];
};

export const industryPages: IndustryPage[] = [
  {
    slug: "real-estate",
    industryId: "real-estate",
    name: "Real estate",
    metaTitle: "AI Lead Calling for Real Estate in India",
    metaDescription:
      "AI voice agent for builders and real-estate agents: calls every property lead from your ads, checks BHK, budget and timeline, and books site visits on WhatsApp.",
    keywords: ["real estate lead management", "AI calling for real estate", "real estate leads Hyderabad", "property lead qualification", "site visit booking automation"],
    title: "Turn property enquiries into site visits.",
    lead: "Every lead from your project ads gets a call in seconds. The AI asks BHK, budget and timeline, sends the floor plan on WhatsApp and books the site visit.",
    problems: ["Leads go cold while the sales team is out on site visits.", "Many enquiries are just browsing, and it takes hours of calls to find real buyers.", "Brochures and price sheets are sent late or not at all."],
    questions: ["2 BHK or 3 BHK?", "What's your budget range?", "Are you planning to buy in the next three months?", "Self-use or investment?", "Which day suits you for a site visit?"],
    followUps: ["Floor plan and price sheet", "Project location pin", "Site-visit booking and reminder"],
    faq: [
      { q: "Can the AI book site visits?", a: "Yes. When a lead is interested, the agent offers available slots and confirms the visit on WhatsApp, with a reminder before the day." },
      { q: "Does it work for multiple projects?", a: "Yes. Each project can have its own script, documents and follow-up messages." },
    ],
  },
  {
    slug: "education",
    industryId: "education",
    name: "Education",
    metaTitle: "AI Admission Calling for Colleges & Coaching",
    metaDescription:
      "Call every admission enquiry within seconds. Our AI agent asks course, batch and start date, sends the brochure and fee structure, and books counselling calls.",
    keywords: ["admission enquiry management", "AI calling for education", "student lead follow up", "coaching centre leads", "edtech lead qualification"],
    title: "Every admission enquiry, called in seconds.",
    lead: "Students and parents compare several institutes at once. The first one to call usually wins. Our AI calls first, answers the basics and books the counselling session.",
    problems: ["Enquiries spike around admission season and counsellors can't keep up.", "Parents want quick answers about fees, batches and timings.", "Leads from ads are mixed with students who are only browsing."],
    questions: ["Which course are you interested in?", "Weekday or weekend batch?", "When would you like to start?", "Is this for you or your child?"],
    followUps: ["Course brochure and fee structure", "Counselling call booking", "Batch start reminders"],
    faq: [
      { q: "Can parents talk to the AI in Telugu or Hindi?", a: "Yes. Telugu, Hindi and English are included, and the agent can switch to the language the parent prefers." },
      { q: "Does it replace our counsellors?", a: "No. It handles the first call and books qualified students with your counsellors, so they spend time on serious applicants." },
    ],
  },
  {
    slug: "healthcare",
    industryId: "healthcare",
    name: "Healthcare & clinics",
    metaTitle: "AI Appointment Calling for Clinics",
    metaDescription:
      "Patient enquiries from your ads are called within seconds, asked about their concern and preferred time, and booked with appointment reminders on WhatsApp.",
    keywords: ["clinic appointment booking automation", "patient lead follow up", "AI calling for clinics", "hospital lead management", "dental clinic leads"],
    title: "From ad enquiry to booked appointment.",
    lead: "Patients who enquire want a quick answer. The AI calls, understands what they need, offers a slot and sends the clinic location and reminder on WhatsApp.",
    problems: ["Front-desk staff are busy with walk-in patients.", "Enquiries after clinic hours are not called back until the next day.", "No-shows waste doctor time."],
    questions: ["What would you like to consult the doctor about?", "Is this your first visit?", "Which day and time suit you?"],
    followUps: ["Appointment confirmation", "Clinic location and timings", "Reminder before the visit"],
    faq: [
      { q: "Does the AI give medical advice?", a: "No. It only collects the reason for the visit and books the appointment. Medical questions are passed to your clinic staff." },
      { q: "Can it reduce no-shows?", a: "WhatsApp reminders before the appointment help patients remember and let them reschedule easily." },
    ],
  },
  {
    slug: "automobile-dealers",
    industryId: "auto",
    name: "Automobile dealers",
    metaTitle: "AI Lead Calling for Car & Bike Dealers",
    metaDescription:
      "Call every vehicle enquiry within seconds, ask model, variant and budget, share the on-road price on WhatsApp and book test drives automatically.",
    keywords: ["car dealer lead management", "test drive booking automation", "automobile dealer leads", "AI calling for car dealers", "two wheeler dealer leads"],
    title: "More test drives from the same ad budget.",
    lead: "Vehicle buyers enquire at several dealers. Call first, share the on-road price and book the test drive before they visit someone else.",
    problems: ["Launch campaigns bring hundreds of enquiries in a few days.", "Sales staff are busy on the showroom floor.", "Leads ask for price and disappear when no one calls back."],
    questions: ["Which model and variant?", "Petrol, diesel, CNG or EV?", "Exchange or new purchase?", "When can you come for a test drive?"],
    followUps: ["On-road price for the lead's city", "Test-drive booking and reminder", "Finance and exchange details"],
    faq: [
      { q: "Can it handle launch-day volume?", a: "Yes. The AI calls many leads at the same time, so every enquiry gets a call within seconds even on launch day." },
      { q: "Does it work for two-wheeler dealers?", a: "Yes. The script and follow-ups are set up for the vehicles you sell." },
    ],
  },
  {
    slug: "interiors",
    industryId: "interiors",
    name: "Interiors",
    metaTitle: "Lead Qualification for Interior Designers",
    metaDescription:
      "Qualify interior design enquiries automatically: new home or renovation, budget, possession date. Share designs on WhatsApp and book designer visits.",
    keywords: ["interior design leads", "modular kitchen leads", "interior designer lead management", "home interiors lead follow up"],
    title: "Meet clients who are ready to start.",
    lead: "Interior enquiries range from a single wardrobe to a full home. The AI asks the right questions up front so your designers spend time on projects that fit.",
    problems: ["Designers spend hours on calls with leads who aren't ready.", "Budget and possession dates are unclear until the first meeting.", "Portfolio and design ideas aren't shared quickly enough."],
    questions: ["New home or renovation?", "Which rooms — kitchen, wardrobes, full home?", "What's your approximate budget?", "When is possession?"],
    followUps: ["Design ideas in the lead's budget range", "Designer visit booking", "Quote follow-up reminders"],
    faq: [
      { q: "Can it share our portfolio?", a: "Yes. The WhatsApp follow-up can send design images, a catalogue or a link to your portfolio." },
      { q: "Can we set a minimum budget?", a: "Yes. Leads below your budget can be tagged for nurturing instead of a designer visit." },
    ],
  },
  {
    slug: "local-services",
    industryId: "local",
    name: "Local services",
    metaTitle: "AI Lead Calling for Local Service Businesses",
    metaDescription:
      "For AC repair, pest control, cleaning, salons and other local services: every enquiry is called in seconds, priced on WhatsApp and booked into a slot.",
    keywords: ["local service business leads", "service booking automation", "AC repair leads", "home services lead follow up"],
    title: "Book the job before a competitor calls back.",
    lead: "Local service customers usually book whoever answers first. The AI calls in seconds, confirms the service and books a slot.",
    problems: ["Owners are out on jobs and miss calls.", "Customers call three businesses and book the first to respond.", "Price questions take up phone time."],
    questions: ["What service do you need?", "Where are you located?", "When should we come over?"],
    followUps: ["Price list", "Slot confirmation", "Technician arrival reminder"],
    faq: [
      { q: "Is it affordable for a small business?", a: "Plans start at ₹30,000 a month for up to 1,000 leads. If you get fewer leads, talk to us and we'll suggest the right setup." },
      { q: "Can it handle several service types?", a: "Yes. The agent asks which service the customer needs and follows up with the right price list." },
    ],
  },
];

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  published: string;
  readMinutes: number;
  sections: { heading: string; body: string[]; list?: string[] }[];
};

export const guides: Guide[] = [
  {
    slug: "how-to-follow-up-facebook-lead-ads",
    title: "How to follow up Facebook and Instagram lead ads (without losing leads)",
    metaTitle: "How to Follow Up Facebook & Instagram Leads",
    description:
      "A step-by-step guide to following up Meta lead ads: how fast to call, what to ask, what to send on WhatsApp, and how to automate it.",
    keywords: ["how to follow up facebook leads", "facebook lead ads follow up", "instagram lead follow up", "lead ads best practices"],
    published: "2026-12-11",
    readMinutes: 6,
    sections: [
      {
        heading: "Why lead ads need fast follow-up",
        body: [
          "Meta lead forms are quick to fill. That's good for volume, but it also means many people submit a form and forget about it within hours. The longer you wait to call, the less likely they are to remember your ad or pick up.",
          "The goal is simple: reach every lead while they still remember you, find out who is serious, and give the serious ones a clear next step.",
        ],
      },
      {
        heading: "Step 1 — Get leads out of Meta instantly",
        body: [
          "Don't download CSV files once a day. Connect your lead forms to a CRM so each lead arrives within seconds, with the campaign and ad it came from.",
        ],
      },
      {
        heading: "Step 2 — Call within minutes, not days",
        body: [
          "Call as soon as possible after the form is submitted. If no one answers, try again later the same day at a different time, and send a short WhatsApp message so the lead knows who called.",
        ],
      },
      {
        heading: "Step 3 — Ask three to five qualifying questions",
        body: ["Keep the first call short. Ask only what you need to decide the next step:"],
        list: ["What exactly are you looking for?", "What budget range are you considering?", "When are you planning to buy or start?", "What's the best time to talk in detail?"],
      },
      {
        heading: "Step 4 — Send the right thing on WhatsApp",
        body: [
          "Right after the call, send what the lead asked for — a brochure, price sheet, location or booking link. Follow up with a reminder before any visit or appointment.",
        ],
      },
      {
        heading: "Step 5 — Score leads and hand the hot ones to sales",
        body: [
          "Tag each lead (hot, warm, nurture) based on the answers. Your sales team calls the hot leads first; warm leads get WhatsApp nurturing; the rest are kept for later campaigns.",
        ],
      },
      {
        heading: "How to automate all of this",
        body: [
          "MGRS Global's AI lead automation does every step above automatically: leads sync from Meta in seconds, an AI voice agent calls and qualifies them in Telugu, Hindi or English, WhatsApp follow-ups go out by themselves, and your dashboard shows who is ready to buy.",
        ],
      },
    ],
  },
  {
    slug: "ai-voice-agent-vs-telecaller",
    title: "AI voice agent vs telecaller: which should handle your leads?",
    metaTitle: "AI Voice Agent vs Telecaller: Cost & Speed",
    description:
      "An honest comparison of AI calling agents and human telecallers for lead qualification in India: speed, cost, languages, and how to use both together.",
    keywords: ["AI voice agent vs telecaller", "AI telecaller India", "replace telecallers with AI", "AI calling cost India"],
    published: "2026-12-11",
    readMinutes: 5,
    sections: [
      {
        heading: "What each one is good at",
        body: [
          "Telecallers are good at long conversations, handling unusual objections and building relationships. AI voice agents are good at speed, consistency and volume: calling every lead within seconds, at any hour, and asking the same qualifying questions every time.",
        ],
      },
      {
        heading: "Speed",
        body: ["A telecaller can only make one call at a time and works fixed hours. An AI agent can call many leads at once, including at night and on holidays, so no lead waits."],
      },
      {
        heading: "Cost",
        body: [
          "A telecaller's cost includes salary, training, management and attrition. An AI agent is priced by plan and usage. For first-call qualification, AI usually costs less per call — but the right comparison is cost per qualified lead, not cost per call.",
        ],
      },
      {
        heading: "Languages",
        body: ["Hiring telecallers for every language is hard. An AI agent can speak Telugu, Hindi, English and more from day one."],
      },
      {
        heading: "The best setup: use both",
        body: [
          "Let the AI make the first call to every lead, qualify them and send WhatsApp follow-ups. Your human team then spends their day on the leads that are actually ready to buy. That's how MGRS Global's AI lead automation is designed to work.",
        ],
      },
    ],
  },
  {
    slug: "lead-qualification-questions",
    title: "Lead qualification questions that work for Indian businesses",
    metaTitle: "Lead Qualification Questions (With Templates)",
    description:
      "Ready-to-use lead qualification questions for real estate, education, clinics, car dealers, interiors and local services — plus how to score the answers.",
    keywords: ["lead qualification questions", "how to qualify leads", "sales qualification questions", "lead scoring"],
    published: "2026-12-11",
    readMinutes: 5,
    sections: [
      {
        heading: "The four things every qualifying call should find out",
        body: ["Whatever you sell, a short first call should answer four questions:"],
        list: ["Need — what exactly do they want?", "Budget — can they afford it?", "Timeline — when will they decide?", "Next step — visit, demo, appointment or call back?"],
      },
      { heading: "Real estate", body: ["2 BHK or 3 BHK? Budget range? Buying in the next three months? Self-use or investment? Which day for a site visit?"] },
      { heading: "Education", body: ["Which course? Weekday or weekend batch? When do you want to start? Is this for you or your child?"] },
      { heading: "Clinics and hospitals", body: ["What would you like to consult about? First visit? Which day and time suit you?"] },
      { heading: "Car and bike dealers", body: ["Which model and variant? Fuel type? Exchange or new? When can you come for a test drive?"] },
      { heading: "Interiors", body: ["New home or renovation? Which rooms? Approximate budget? Possession date?"] },
      {
        heading: "How to score the answers",
        body: [
          "Give each lead a simple score: hot (clear need, budget fits, buying soon), warm (interested but later or unsure) and nurture (just browsing). Hot leads go straight to your sales team; warm leads get WhatsApp follow-ups.",
          "MGRS Global's AI voice agent asks these questions on every call and scores leads automatically, in Telugu, Hindi or English.",
        ],
      },
    ],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
export const getIndustryPage = (slug: string) => industryPages.find((s) => s.slug === slug);
export const getGuide = (slug: string) => guides.find((s) => s.slug === slug);
