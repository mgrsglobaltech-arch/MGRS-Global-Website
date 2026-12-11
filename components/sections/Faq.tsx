import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/brand/Diamond";
import { Reveal } from "@/components/motion/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { JsonLd } from "@/components/seo/JsonLd";

type QA = { q: string; a: string; link?: { href: string; label: string } };

/** FAQ accordion + FAQPage JSON-LD (CLAUDE.md §6.12). TBC answers are excluded from structured data. */
export function Faq({ items, title = "Questions, answered." }: { items: QA[]; title?: string }) {
  const publishable = items.filter((i) => !i.a.includes("[TBC"));
  return (
    <section id="faq" aria-labelledby="faq-title" className="section scroll-mt-20 border-t border-line-dark">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: publishable.map((i) => ({
            "@type": "Question",
            name: i.q,
            acceptedAnswer: { "@type": "Answer", text: i.a },
          })),
        }}
      />
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-title" className="h2 mt-5">{title}</h2>
          <p className="lead mt-5">
            Something else?{" "}
            <Link prefetch={false} href="/contact" className="text-white underline underline-offset-4 hover:text-champagne">
              Ask us directly
            </Link>
            .
          </p>
        </Reveal>
        <Accordion type="single" collapsible className="border-t border-line-dark">
          {items.map((i, idx) => (
            <AccordionItem key={i.q} value={`q${idx}`}>
              <AccordionTrigger>{i.q}</AccordionTrigger>
              <AccordionContent>
                <p>{i.a}</p>
                {i.link && (
                  <Link href={i.link.href} className="mt-3 inline-flex items-center gap-1.5 font-semibold text-white hover:text-champagne">
                    {i.link.label} <ArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
