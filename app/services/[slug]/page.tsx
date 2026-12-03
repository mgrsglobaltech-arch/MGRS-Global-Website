import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, PlaceholderSection } from "@/components/sections/PageHero";
import { getService, services } from "@/content/services";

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
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
      <PlaceholderSection title="Coming in Phase 3" />
    </>
  );
}
