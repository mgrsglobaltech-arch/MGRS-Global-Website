import { ShieldCheck, Mic, MessageCircle, Database } from "lucide-react";
import { Eyebrow } from "@/components/brand/Diamond";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

const why = [
  { title: "One partner for leads, software and talent", text: "The same team that automates your leads can build your app and staff your tech team." },
  { title: "Built in Hyderabad, serving India and abroad", text: "Based in Kondapur, working with startups, SMBs, enterprises and international clients." },
  { title: "Clear pricing, short commitment", text: "Published prices sized to your lead volume, with a minimum term of just 3 months." },
  { title: "Direct access to the founding team", text: "You work with the people who build the product — not a ticket queue." },
];

/** Why MGRS Global (CLAUDE.md §6.10). */
export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="section border-t border-line-dark">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <Eyebrow>Why MGRS Global</Eyebrow>
          <h2 id="why-title" className="h2 mt-5">
            A small team that owns the outcome.
          </h2>
        </Reveal>
        <Stagger className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {why.map((w) => (
            <StaggerItem key={w.title}>
              <span aria-hidden className="mb-5 block size-4 rotate-45 bg-signal" />
              <h3 className="h3">{w.title}</h3>
              <p className="mt-2 text-muted-dark-2">{w.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Trust & compliance strip (CLAUDE.md §6.11). [Confirm each statement before launch; no certifications.] */
export function TrustStrip() {
  const items = [
    { icon: ShieldCheck, text: "Calls only to leads who opted in through your ad forms" },
    { icon: Mic, text: "Voice cloned only with your written consent" },
    { icon: MessageCircle, text: "WhatsApp via the official WhatsApp Business API" },
    { icon: Database, text: "Your data stays yours" },
  ];
  return (
    <section aria-label="Trust and compliance" className="border-y border-line-dark bg-ink-2">
      <ul className="container-x grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((i) => (
          <li key={i.text} className="flex items-start gap-3 text-[15px] leading-snug text-muted-dark">
            <i.icon className="mt-0.5 size-5 flex-none text-champagne" aria-hidden />
            {i.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
