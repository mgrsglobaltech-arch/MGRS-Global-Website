/** /product content — CLAUDE.md §7. */
export const productFeatures = [
  { title: "Meta lead sync", text: "Leads from your Facebook & Instagram lead forms arrive in the CRM within seconds." },
  { title: "AI voice agent", text: "Calls every lead to ask your qualifying questions — interest, budget, timeline, best time to talk." },
  { title: "Your cloned voice", text: "The agent can speak in your own voice, cloned only with your written consent." },
  { title: "Lead scoring & tags", text: "Answers become tags and a score so your team calls the hottest leads first." },
  { title: "WhatsApp automation", text: "Follow-ups, brochures, reminders and booking links sent automatically." },
  { title: "Client dashboard", text: "Leads, calls, outcomes, qualified leads and conversions — all in one view." },
  { title: "Team notifications", text: "Your sales team is alerted the moment a lead is ready for a call." },
  { title: "Weekly reports", text: "A weekly summary of leads, calls, outcomes and conversions (Growth and above)." },
];

export const integrations = [
  { name: "Meta Lead Ads", note: "Facebook & Instagram lead forms", confirmed: true },
  { name: "WhatsApp Business API", note: "Official API for follow-ups", confirmed: true },
  { name: "Zoho · HubSpot · Salesforce", note: "Connect your existing CRM (one-time add-on)", confirmed: true },
  { name: "Built-in CRM & dashboard", note: "Included in every plan", confirmed: true },
];

export const setupSteps = [
  { name: "Kickoff", text: "We learn your offer, your leads and what a qualified lead looks like." },
  { name: "Connect", text: "We connect your Meta lead forms and CRM." },
  { name: "Voice", text: "With your written consent, we set up the agent in your voice." },
  { name: "Scripts", text: "We write the call script and WhatsApp follow-ups with you." },
  { name: "Go live", text: "Your leads start getting called. We tune the scripts from real calls." },
];

/** e.g. "7" — shown as "Live in X days". Leave empty to hide the number. */
export const setupDays = "";

export const consentPoints = [
  { title: "Opted-in leads only", text: "We only call people who submitted your ad form and agreed to be contacted." },
  { title: "Voice consent", text: "Your voice is cloned only with your written consent and used only for your own leads." },
  { title: "Official WhatsApp API", text: "Follow-ups go through the official WhatsApp Business API and its message policies." },
  { title: "Your data stays yours", text: "Lead data belongs to you. We don't sell it or use it for anyone else." },
];
