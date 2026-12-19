import type { Metadata } from "next";
import { LightZone } from "@/components/sections/LightZone";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, PhoneCall, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Blocks";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { DiamondList } from "@/components/brand/Diamond";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { breadcrumbs } from "@/lib/seo";
import { getIndustryPage, industryPages, solutions } from "@/content/seo-pages";
import { industries } from "@/content/industries";
import { site } from "@/content/site";

export function generateStaticParams() {
  return industryPages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getIndustryPage((await params).slug);
  if (!p) return {};
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    keywords: p.keywords,
    alternates: { canonical: `/industries/${p.slug}` },
    openGraph: { title: p.metaTitle, description: p.metaDescription, url: `/industries/${p.slug}` },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getIndustryPage((await params).slug);
  if (!p) notFound();
  const sample = industries.find((i) => i.id === p.industryId);
  const others = industryPages.filter((o) => o.slug !== p.slug);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `AI lead automation for ${p.name.toLowerCase()}`,
            serviceType: "AI lead qualification and follow-up",
            description: p.metaDescription,
            audience: { "@type": "BusinessAudience", name: p.name },
            provider: { "@id": `${site.url}/#organization` },
            areaServed: ["IN", "Worldwide"],
            url: `${site.url}/industries/${p.slug}`,
          },
          breadcrumbs([
            { name: "Industries", path: "/industries" },
            { name: p.name, path: `/industries/${p.slug}` },
          ]),
        ]}
      />
      <PageHero eyebrow={`AI lead automation · ${p.name}`} title={p.title} lead={p.lead}>
        <Button asChild size="lg">
          <Link prefetch={false} href={`/demo?interest=${encodeURIComponent(p.name)}`}>
            Book a demo <ArrowRight aria-hidden />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
        </Button>
      </PageHero>

      <LightZone>
      <Section labelledBy="problem-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHead id="problem-title" eyebrow="The problem" title="Paid leads that never get a proper call." />
          <Reveal>
            <DiamondList items={p.problems} className="space-y-5 text-lg text-muted-dark md:text-xl" />
          </Reveal>
        </div>
      </Section>
      </LightZone>

      <Section labelledBy="ask-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead id="ask-title" eyebrow="What the AI asks" title="Your questions, on every call." />
            <Reveal className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-2 font-bold text-white">
                  <PhoneCall className="size-4 text-champagne" aria-hidden /> On the call
                </h3>
                <DiamondList items={p.questions} className="mt-4 space-y-3 text-muted-dark" />
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-bold text-white">
                  <MessageCircle className="size-4 text-champagne" aria-hidden /> On WhatsApp
                </h3>
                <DiamondList items={p.followUps} className="mt-4 space-y-3 text-muted-dark" />
              </div>
            </Reveal>
          </div>
          {sample && (
            <Reveal className="card self-start p-6 md:p-8">
              <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wide text-muted-dark-2">
                <span>Sample call</span>
                <span>Illustrative</span>
              </p>
              <p className="mt-5 text-[13px] text-muted-dark-2">
                {sample.lead.name} · {sample.lead.source} · {sample.lead.campaign}
              </p>
              <dl className="mt-5 space-y-4 text-[15px]">
                <div>
                  <dt className="font-semibold text-signal">AI</dt>
                  <dd className="mt-1 text-white">&ldquo;{sample.question}&rdquo;</dd>
                </div>
                <div>
                  <dt className="font-semibold text-muted-dark-2">Lead</dt>
                  <dd className="mt-1 text-muted-dark">&ldquo;{sample.reply}&rdquo;</dd>
                </div>
                <div>
                  <dt className="font-semibold text-signal">AI on WhatsApp</dt>
                  <dd className="mt-1 text-white">&ldquo;{sample.followUp}&rdquo;</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-2">
                {sample.tags.map((t) => (
                  <span key={t} className="rounded-full border border-champagne/40 bg-champagne-soft px-3 py-1 text-[13px] text-white">
                    {t}
                  </span>
                ))}
              </div>
              <p className="mt-6 border-t border-line-dark pt-4 text-[14px] text-muted-dark">
                Outcome: <span className="font-semibold text-white">{sample.outcome}</span>
              </p>
            </Reveal>
          )}
        </div>
      </Section>

      <LightZone>
      <Faq items={p.faq} />

      <RelatedLinks
        links={[
          ...solutions.map((o) => ({ href: `/solutions/${o.slug}`, label: o.eyebrow, text: o.metaDescription.split(".")[0] + "." })),
          ...others.map((o) => ({ href: `/industries/${o.slug}`, label: `For ${o.name.toLowerCase()}`, text: o.title })),
        ]}
      />
      </LightZone>
      <CtaBand />
    </>
  );
}
