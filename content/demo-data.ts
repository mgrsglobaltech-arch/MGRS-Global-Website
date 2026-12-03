/**
 * Illustrative sample data for interactive demos. Not real customers or results —
 * every place this is rendered must carry an "Illustrative" label.
 */
export const sampleLeads = [
  { name: "Priya", city: "Hyderabad", source: "Instagram ad" },
  { name: "Rahul", city: "Bengaluru", source: "Facebook ad" },
  { name: "Ananya", city: "Pune", source: "Instagram ad" },
  { name: "Karthik", city: "Chennai", source: "Facebook ad" },
  { name: "Sneha", city: "Vijayawada", source: "Instagram ad" },
  { name: "Arjun", city: "Mumbai", source: "Facebook ad" },
  { name: "Divya", city: "Warangal", source: "Instagram ad" },
  { name: "Vikram", city: "Delhi", source: "Facebook ad" },
];

export type Lang = "en" | "te" | "hi";
export type Scenario = "real-estate" | "education" | "clinic";

export const scenarios: { id: Scenario; label: string }[] = [
  { id: "real-estate", label: "Real estate enquiry" },
  { id: "education", label: "Education / admissions" },
  { id: "clinic", label: "Clinic appointment" },
];

export const languages: { id: Lang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "te", label: "Telugu" },
  { id: "hi", label: "Hindi" },
];

type Line = { who: "agent" | "lead"; t: number; text: string };

/** Sample transcripts. `t` = start second. Audio: /public/audio/demo-{scenario}-{lang}.mp3 [placeholder]. */
export const transcripts: Record<Scenario, Record<Lang, Line[]>> = {
  "real-estate": {
    en: [
      { who: "agent", t: 0, text: "Hi Priya, this is Ravi from Skyline Homes. You enquired about our Kondapur project on Instagram — is now a good time?" },
      { who: "lead", t: 6, text: "Yes, tell me." },
      { who: "agent", t: 8, text: "Great. Are you looking for a 2 BHK or a 3 BHK?" },
      { who: "lead", t: 11.5, text: "3 BHK, for my family." },
      { who: "agent", t: 14, text: "And roughly what budget are you planning, and by when?" },
      { who: "lead", t: 17.5, text: "Around 1.2 crore, in the next two or three months." },
      { who: "agent", t: 21.5, text: "Perfect. I'll WhatsApp you the floor plans now. Would Saturday at 11 work for a site visit?" },
      { who: "lead", t: 27, text: "Saturday works." },
    ],
    te: [
      { who: "agent", t: 0, text: "హలో ప్రియ గారు, నేను స్కైలైన్ హోమ్స్ నుండి రవి. మీరు ఇన్‌స్టాగ్రామ్‌లో మా కొండాపూర్ ప్రాజెక్ట్ గురించి అడిగారు — ఇప్పుడు మాట్లాడవచ్చా?" },
      { who: "lead", t: 6, text: "అవును, చెప్పండి." },
      { who: "agent", t: 8, text: "మీకు 2 BHK కావాలా, 3 BHK కావాలా?" },
      { who: "lead", t: 11.5, text: "3 BHK, ఫ్యామిలీ కోసం." },
      { who: "agent", t: 14, text: "మీ బడ్జెట్ సుమారు ఎంత, ఎప్పటిలోగా కొనాలనుకుంటున్నారు?" },
      { who: "lead", t: 17.5, text: "సుమారు 1.2 కోట్లు, రెండు మూడు నెలల్లో." },
      { who: "agent", t: 21.5, text: "సరే. ఫ్లోర్ ప్లాన్స్ ఇప్పుడే వాట్సాప్ చేస్తాను. శనివారం 11 గంటలకు సైట్ విజిట్ కుదురుతుందా?" },
      { who: "lead", t: 27, text: "శనివారం ఓకే." },
    ],
    hi: [
      { who: "agent", t: 0, text: "नमस्ते प्रिया जी, मैं स्काईलाइन होम्स से रवि बोल रहा हूँ। आपने इंस्टाग्राम पर हमारे कोंडापुर प्रोजेक्ट के बारे में पूछा था — क्या अभी बात हो सकती है?" },
      { who: "lead", t: 6, text: "हाँ, बताइए।" },
      { who: "agent", t: 8, text: "आप 2 BHK देख रही हैं या 3 BHK?" },
      { who: "lead", t: 11.5, text: "3 BHK, फ़ैमिली के लिए।" },
      { who: "agent", t: 14, text: "आपका बजट लगभग कितना है, और कब तक लेना चाहती हैं?" },
      { who: "lead", t: 17.5, text: "लगभग 1.2 करोड़, अगले दो-तीन महीने में।" },
      { who: "agent", t: 21.5, text: "बढ़िया। मैं अभी व्हाट्सऐप पर फ़्लोर प्लान भेजता हूँ। शनिवार 11 बजे साइट विज़िट ठीक रहेगी?" },
      { who: "lead", t: 27, text: "शनिवार ठीक है।" },
    ],
  },
  education: {
    en: [
      { who: "agent", t: 0, text: "Hi Rahul, this is the admissions desk at Bright Path Academy. You asked about our data science course — got a minute?" },
      { who: "lead", t: 6, text: "Sure." },
      { who: "agent", t: 7.5, text: "Are you looking at weekday classes or the weekend batch?" },
      { who: "lead", t: 10.5, text: "Weekend, I'm working." },
      { who: "agent", t: 12.5, text: "Got it. When would you like to start?" },
      { who: "lead", t: 15, text: "Next month if possible." },
      { who: "agent", t: 17, text: "The next weekend batch starts on the 10th. I'll WhatsApp you the brochure and fees, and book a counselling call?" },
      { who: "lead", t: 23.5, text: "Yes, please." },
    ],
    te: [
      { who: "agent", t: 0, text: "హలో రాహుల్ గారు, బ్రైట్ పాత్ అకాడమీ అడ్మిషన్స్ నుండి మాట్లాడుతున్నాను. మీరు డేటా సైన్స్ కోర్సు గురించి అడిగారు — ఒక నిమిషం ఉందా?" },
      { who: "lead", t: 6, text: "చెప్పండి." },
      { who: "agent", t: 7.5, text: "మీకు వీక్‌డే క్లాసులు కావాలా, వీకెండ్ బ్యాచ్ కావాలా?" },
      { who: "lead", t: 10.5, text: "వీకెండ్, నేను జాబ్ చేస్తున్నాను." },
      { who: "agent", t: 12.5, text: "సరే. ఎప్పుడు మొదలుపెట్టాలనుకుంటున్నారు?" },
      { who: "lead", t: 15, text: "వీలైతే వచ్చే నెల." },
      { who: "agent", t: 17, text: "తదుపరి వీకెండ్ బ్యాచ్ 10వ తేదీన మొదలవుతుంది. బ్రోచర్, ఫీజు వివరాలు వాట్సాప్ చేసి, కౌన్సెలింగ్ కాల్ బుక్ చేయనా?" },
      { who: "lead", t: 23.5, text: "అవును, చేయండి." },
    ],
    hi: [
      { who: "agent", t: 0, text: "नमस्ते राहुल जी, ब्राइट पाथ अकैडमी के एडमिशन डेस्क से बात कर रहा हूँ। आपने डेटा साइंस कोर्स के बारे में पूछा था — एक मिनट है?" },
      { who: "lead", t: 6, text: "हाँ, बोलिए।" },
      { who: "agent", t: 7.5, text: "आपको वीकडे क्लास चाहिए या वीकेंड बैच?" },
      { who: "lead", t: 10.5, text: "वीकेंड, मैं जॉब करता हूँ।" },
      { who: "agent", t: 12.5, text: "ठीक है। आप कब से शुरू करना चाहेंगे?" },
      { who: "lead", t: 15, text: "हो सके तो अगले महीने।" },
      { who: "agent", t: 17, text: "अगला वीकेंड बैच 10 तारीख से है। मैं व्हाट्सऐप पर ब्रोशर और फ़ीस भेज दूँ, और काउंसलिंग कॉल बुक कर दूँ?" },
      { who: "lead", t: 23.5, text: "हाँ, कर दीजिए।" },
    ],
  },
  clinic: {
    en: [
      { who: "agent", t: 0, text: "Hello Sneha, this is CareWell Clinic calling about your appointment request. Is this a good time?" },
      { who: "lead", t: 5.5, text: "Yes." },
      { who: "agent", t: 7, text: "What would you like to consult the doctor about?" },
      { who: "lead", t: 9.5, text: "Skin allergy, it's been a week." },
      { who: "agent", t: 12.5, text: "Thank you. Which day suits you — weekday evening or Saturday morning?" },
      { who: "lead", t: 16.5, text: "Tuesday evening." },
      { who: "agent", t: 18.5, text: "I have Tuesday at 5:30 PM with Dr. Rao. I'll send the confirmation and location on WhatsApp." },
      { who: "lead", t: 24, text: "Great, thanks." },
    ],
    te: [
      { who: "agent", t: 0, text: "హలో స్నేహ గారు, కేర్‌వెల్ క్లినిక్ నుండి మీ అపాయింట్‌మెంట్ గురించి కాల్ చేస్తున్నాను. ఇప్పుడు మాట్లాడవచ్చా?" },
      { who: "lead", t: 5.5, text: "అవును." },
      { who: "agent", t: 7, text: "డాక్టర్‌ని ఏ సమస్య గురించి కలవాలనుకుంటున్నారు?" },
      { who: "lead", t: 9.5, text: "స్కిన్ అలర్జీ, ఒక వారం నుండి ఉంది." },
      { who: "agent", t: 12.5, text: "సరే. మీకు ఏ రోజు వీలు — వీక్‌డే సాయంత్రమా, శనివారం ఉదయమా?" },
      { who: "lead", t: 16.5, text: "మంగళవారం సాయంత్రం." },
      { who: "agent", t: 18.5, text: "మంగళవారం సాయంత్రం 5:30కి డా. రావు గారితో స్లాట్ ఉంది. కన్ఫర్మేషన్, లొకేషన్ వాట్సాప్ చేస్తాను." },
      { who: "lead", t: 24, text: "థాంక్స్." },
    ],
    hi: [
      { who: "agent", t: 0, text: "नमस्ते स्नेहा जी, केयरवेल क्लिनिक से आपकी अपॉइंटमेंट रिक्वेस्ट के बारे में कॉल कर रहे हैं। क्या अभी बात हो सकती है?" },
      { who: "lead", t: 5.5, text: "हाँ।" },
      { who: "agent", t: 7, text: "आप डॉक्टर से किस बारे में सलाह लेना चाहती हैं?" },
      { who: "lead", t: 9.5, text: "स्किन एलर्जी, एक हफ़्ते से है।" },
      { who: "agent", t: 12.5, text: "धन्यवाद। आपको कौन सा दिन ठीक रहेगा — वीकडे शाम या शनिवार सुबह?" },
      { who: "lead", t: 16.5, text: "मंगलवार शाम।" },
      { who: "agent", t: 18.5, text: "मंगलवार शाम 5:30 बजे डॉ. राव के साथ स्लॉट है। मैं व्हाट्सऐप पर कन्फ़र्मेशन और लोकेशन भेज देता हूँ।" },
      { who: "lead", t: 24, text: "बढ़िया, धन्यवाद।" },
    ],
  },
};

export const callOutcomes: Record<Scenario, { status: string; tags: string[]; next: string }> = {
  "real-estate": { status: "Qualified", tags: ["3 BHK", "Budget ~₹1.2 Cr", "2–3 months", "Site visit Sat 11 AM"], next: "Floor plans sent on WhatsApp" },
  education: { status: "Qualified", tags: ["Data science", "Weekend batch", "Starts next month"], next: "Counselling call booked" },
  clinic: { status: "Booked", tags: ["Dermatology", "Tue 5:30 PM", "Dr. Rao"], next: "Confirmation sent on WhatsApp" },
};

/** Dashboard preview — illustrative numbers. */
export const dashboardRanges = {
  "7d": { label: "Last 7 days", days: 7 },
  "30d": { label: "Last 30 days", days: 30 },
} as const;

export const campaigns = ["All campaigns", "Kondapur launch", "Weekend open house", "Retargeting"] as const;

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function buildDashboard(days: number, campaignIndex: number) {
  const rnd = seeded(days * 31 + campaignIndex * 7 + 3);
  const scale = campaignIndex === 0 ? 1 : 0.28 + campaignIndex * 0.08;
  const series = Array.from({ length: days }, (_, i) => {
    const base = 38 + Math.sin(i / 2.3) * 9 + rnd() * 14;
    const leads = Math.round(base * scale);
    const qualified = Math.round(leads * (0.32 + rnd() * 0.1));
    return { day: `D${i + 1}`, leads, qualified };
  });
  const leads = series.reduce((a, d) => a + d.leads, 0);
  const calls = Math.round(leads * 0.98);
  const connected = Math.round(calls * 0.71);
  const qualified = series.reduce((a, d) => a + d.qualified, 0);
  const booked = Math.round(qualified * 0.46);
  return { series, kpis: { leads, calls, connected, qualified, booked } };
}

export const tableLeads = [
  { name: "Priya S.", campaign: "Kondapur launch", status: "Ready for sales call", score: 92, time: "2m ago" },
  { name: "Rahul M.", campaign: "Weekend open house", status: "Qualified", score: 81, time: "9m ago" },
  { name: "Ananya K.", campaign: "Kondapur launch", status: "WhatsApp sent", score: 64, time: "14m ago" },
  { name: "Karthik R.", campaign: "Retargeting", status: "Calling", score: 0, time: "just now" },
  { name: "Sneha P.", campaign: "Weekend open house", status: "Not interested", score: 18, time: "31m ago" },
  { name: "Arjun V.", campaign: "Kondapur launch", status: "Call back Tue", score: 57, time: "48m ago" },
];

/**
 * Demo call recordings present in /public/audio. [TBC — record real demo calls]
 * Add a filename here (e.g. "demo-real-estate-en.mp3") once the file is uploaded,
 * and the call demo will play it with a live waveform instead of the silent simulation.
 */
export const availableAudio: string[] = [];
