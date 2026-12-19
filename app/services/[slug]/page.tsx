import type { Metadata } from "next";
import { LightZone } from "@/components/sections/LightZone";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead, ProcessSteps, CardGrid } from "@/components/sections/Blocks";
import { CtaBand } from "@/components/sections/CtaBand";
import { DiamondList } from "@/components/brand/Diamond";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: s.metaTitle, description: s.metaDescription, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug);
  const isStaffing = s.slug === "it-staffing";

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.name,
            description: s.metaDescription,
            provider: { "@type": "Organization", name: site.name, url: site.url },
            areaServed: ["IN", "Worldwide"],
            url: `${site.url}/services/${s.slug}`,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: site.url },
              { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
              { "@type": "ListItem", position: 3, name: s.name, item: `${site.url}/services/${s.slug}` },
            ],
          },
        ]}
      />
      <PageHero eyebrow={s.eyebrow} title={s.title} lead={s.lead}>
        <Button asChild size="lg">
          <Link prefetch={false} href={`/contact?interest=${encodeURIComponent(s.name)}`}>
            Talk to us <ArrowRight aria-hidden />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
        </Button>
      </PageHero>

      <LightZone>
      <Section labelledBy="deliver-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <SectionHead id="deliver-title" eyebrow="What we deliver" title="What you get." />
          <Reveal>
            <DiamondList items={s.deliver} className="space-y-5 text-lg text-muted-dark md:text-xl" />
          </Reveal>
        </div>
      </Section>

      <Section labelledBy="process-title">
        <SectionHead id="process-title" eyebrow="Process" title={s.processTitle} />
        <ProcessSteps steps={s.process} />
      </Section>
      </LightZone>

      <Section labelledBy="models-title">
        <SectionHead id="models-title" eyebrow="Engagement" title={s.modelsTitle} />
        <CardGrid items={s.models.map((m) => ({ title: m.name, text: m.text }))} cols={s.models.length >= 4 ? 4 : 3} />
      </Section>

      {s.stack && (
        <Section labelledBy="stack-title">
          <SectionHead id="stack-title" eyebrow={isStaffing ? "Roles" : "Technology"} title={s.stackTitle} />
          <ul className="mt-10 flex flex-wrap gap-2">
            {s.stack.map((t) => (
              <li key={t} className="rounded-full border border-line-dark bg-ink-2 px-5 py-2.5 font-semibold text-white">
                {t}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {isStaffing && (
        <Section id="consulting" labelledBy="consulting-title">
          <SectionHead
            id="consulting-title"
            eyebrow="Technology consulting"
            title="Not sure what to build, or who to hire?"
            lead="We help you plan architecture, choose between building and buying, and shape the team you need — before you spend on either."
          />
          <CardGrid
            items={[
              { title: "Architecture reviews", text: "An outside view of your system's design, scalability and risks." },
              { title: "Roadmaps", text: "What to build first, what to defer and what it will take." },
              { title: "Build vs buy", text: "Honest advice on when off-the-shelf tools beat custom software." },
            ]}
          />
        </Section>
      )}

      <LightZone>
      <Section labelledBy="more-title">
        <SectionHead id="more-title" eyebrow="More services" title="Also from MGRS Global." />
        <ul className="mt-10 grid gap-3 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/services/${o.slug}`} className="card group flex h-full flex-col p-6 transition-colors hover:border-white/15">
                <span className="font-bold text-white">{o.name}</span>
                <span className="mt-2 text-[15px] text-muted-dark-2">{o.short}</span>
                <ArrowRight className="mt-6 size-4 text-champagne transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      </LightZone>

      <CtaBand title="Tell us what you need." text="Share your requirement and we'll come back with a clear plan, timeline and cost." />
    </>
  );
}
