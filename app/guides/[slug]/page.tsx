import type { Metadata } from "next";
import { LightZone } from "@/components/sections/LightZone";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { DiamondList } from "@/components/brand/Diamond";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { breadcrumbs } from "@/lib/seo";
import { getGuide, guides, solutions } from "@/content/seo-pages";
import { site } from "@/content/site";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return {
    title: g.metaTitle,
    description: g.description,
    keywords: g.keywords,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { type: "article", title: g.metaTitle, description: g.description, url: `/guides/${g.slug}`, publishedTime: g.published },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const others = guides.filter((o) => o.slug !== g.slug);
  const date = new Date(g.published).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.title,
            description: g.description,
            datePublished: g.published,
            dateModified: g.published,
            author: { "@type": "Person", name: site.founder.name, jobTitle: site.founder.role },
            publisher: { "@id": `${site.url}/#organization` },
            mainEntityOfPage: `${site.url}/guides/${g.slug}`,
            keywords: g.keywords.join(", "),
          },
          breadcrumbs([
            { name: "Guides", path: "/guides" },
            { name: g.title, path: `/guides/${g.slug}` },
          ]),
        ]}
      />
      <PageHero eyebrow={`Guide · ${g.readMinutes} min read`} title={g.title} lead={g.description} />

      <LightZone>
      <article className="container-x py-16 md:py-20">
        <p className="mb-12 text-[14px] text-muted-dark-2">
          By {site.founder.name}, {site.founder.role}, MGRS Global · <time dateTime={g.published}>{date}</time>
        </p>
        <div className="max-w-3xl space-y-12">
          {g.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">{s.heading}</h2>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted-dark">
                {s.body.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
                {s.list && <DiamondList items={s.list} className="space-y-3 pt-1" />}
              </div>
            </section>
          ))}
          <div className="flex flex-wrap gap-3 border-t border-line-dark pt-10">
            <Button asChild size="lg">
              <Link prefetch={false} href="/demo">
                See it on your own leads <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/product">How the product works</Link>
            </Button>
          </div>
        </div>
      </article>

      <RelatedLinks
        links={[
          ...others.map((o) => ({ href: `/guides/${o.slug}`, label: o.title, text: `${o.readMinutes} min read` })),
          ...solutions.map((o) => ({ href: `/solutions/${o.slug}`, label: o.eyebrow, text: o.metaDescription.split(".")[0] + "." })),
        ]}
      />
      </LightZone>
      <CtaBand />
    </>
  );
}
