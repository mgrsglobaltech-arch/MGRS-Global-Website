import type { Metadata } from "next";
import { LightZone } from "@/components/sections/LightZone";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead, ProcessSteps, CardGrid } from "@/components/sections/Blocks";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { breadcrumbs } from "@/lib/seo";
import { getSolution, solutions, industryPages } from "@/content/seo-pages";
import { site } from "@/content/site";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSolution((await params).slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    keywords: s.keywords,
    alternates: { canonical: `/solutions/${s.slug}` },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: `/solutions/${s.slug}` },
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const others = solutions.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.eyebrow,
            serviceType: s.eyebrow,
            description: s.metaDescription,
            provider: { "@id": `${site.url}/#organization` },
            areaServed: ["IN", "Worldwide"],
            availableLanguage: s.language ? [s.language, "English"] : ["English", "Telugu", "Hindi"],
            url: `${site.url}/solutions/${s.slug}`,
          },
          breadcrumbs([
            { name: "Product", path: "/product" },
            { name: s.eyebrow, path: `/solutions/${s.slug}` },
          ]),
        ]}
      />
      <PageHero eyebrow={s.eyebrow} title={s.title} lead={s.lead}>
        <Button asChild size="lg">
          <Link prefetch={false} href="/demo">
            Book a demo <ArrowRight aria-hidden />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/pricing">See pricing</Link>
        </Button>
      </PageHero>

      <LightZone>
      <Section labelledBy="features-title">
        <SectionHead id="features-title" eyebrow="What you get" title="Built for businesses that run lead ads." />
        <CardGrid items={s.points} />
      </Section>
      </LightZone>

      {s.sample && (
        <Section labelledBy="sample-title">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            <SectionHead id="sample-title" eyebrow="Listen" title="Hear a sample call." lead={s.sample.note} />
            <div className="card p-6 md:p-8">
              <p className="font-semibold text-white">{s.sample.label}</p>
              <audio controls preload="none" src={s.sample.src} className="mt-5 w-full">
                Your browser does not support audio playback.
              </audio>
              <p className="mt-4 text-[14px] text-muted-dark-2">
                More scenarios and languages in the <Link href="/product#call-demo" className="text-white underline underline-offset-4">live call demo</Link>.
              </p>
            </div>
          </div>
        </Section>
      )}

      <Section labelledBy="steps-title">
        <SectionHead id="steps-title" eyebrow="How it works" title={s.stepsTitle} />
        <ProcessSteps steps={s.steps} />
      </Section>

      <LightZone>
      <Faq items={s.faq} />

      <RelatedLinks
        links={[
          ...others.map((o) => ({ href: `/solutions/${o.slug}`, label: o.eyebrow, text: o.metaDescription.split(".")[0] + "." })),
          { href: "/product", label: "AI Lead Automation", text: "The full product: capture, call, qualify, follow up, track." },
          ...industryPages.slice(0, 3).map((i) => ({ href: `/industries/${i.slug}`, label: `For ${i.name.toLowerCase()}`, text: i.title })),
          { href: "/guides", label: "Guides", text: "Practical guides on following up and qualifying leads." },
        ]}
      />
      </LightZone>
      <CtaBand />
    </>
  );
}
