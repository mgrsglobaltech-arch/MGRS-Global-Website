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

import transcriptData from "./demo-transcripts.json";
import audioData from "./demo-audio.json";

export type Lang = "en" | "te" | "hi" | "ta" | "kn";
export type Scenario = "real-estate" | "education" | "clinic";

export const scenarios: { id: Scenario; label: string }[] = [
  { id: "real-estate", label: "Real estate enquiry" },
  { id: "education", label: "Education / admissions" },
  { id: "clinic", label: "Clinic appointment" },
];

/** `included` = part of every plan; others are add-on languages. `bcp47` is used for the device-voice fallback. */
export const languages: { id: Lang; label: string; included: boolean; bcp47: string }[] = [
  { id: "en", label: "English", included: true, bcp47: "en-IN" },
  { id: "te", label: "Telugu", included: true, bcp47: "te-IN" },
  { id: "hi", label: "Hindi", included: true, bcp47: "hi-IN" },
  { id: "ta", label: "Tamil", included: false, bcp47: "ta-IN" },
  { id: "kn", label: "Kannada", included: false, bcp47: "kn-IN" },
];

export type Line = { who: "agent" | "lead"; t: number; text: string };

type Timing = { starts: number[]; duration: number };
const timings = audioData as Record<string, Timing>;
const raw = transcriptData as Record<Scenario, Record<Lang, { who: "agent" | "lead"; text: string }[]>>;

/** Rough reading-time estimate for languages without a recording (device-voice playback). */
function estimate(lines: { text: string }[]) {
  let t = 0.25;
  return lines.map((l) => {
    const start = t;
    t += Math.max(1.2, l.text.length / 13) + 0.55;
    return Math.round(start * 100) / 100;
  });
}

/**
 * Sample transcripts. `t` = start second, taken from the generated recording
 * (public/audio/demo-{scenario}-{lang}.mp3, timings in demo-audio.json) or estimated.
 * Recordings are synthetic sample voices (Piper TTS, open-licensed models), not a client's cloned voice.
 */
export const transcripts = Object.fromEntries(
  Object.entries(raw).map(([scen, langs]) => [
    scen,
    Object.fromEntries(
      Object.entries(langs).map(([lang, lines]) => {
        const starts = timings[`demo-${scen}-${lang}.mp3`]?.starts ?? estimate(lines);
        return [lang, lines.map((l, i) => ({ ...l, t: starts[i] }))];
      }),
    ),
  ]),
) as Record<Scenario, Record<Lang, Line[]>>;

/** Total length of a scenario/language demo in seconds. */
export function demoDuration(scen: Scenario, lang: Lang) {
  const rec = timings[`demo-${scen}-${lang}.mp3`];
  if (rec) return rec.duration;
  const lines = transcripts[scen][lang];
  const last = lines[lines.length - 1];
  return last.t + Math.max(1.2, last.text.length / 13) + 0.8;
}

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

/** Demo call recordings present in /public/audio (generated — see demo-audio.json). */
export const availableAudio: string[] = Object.keys(timings);
