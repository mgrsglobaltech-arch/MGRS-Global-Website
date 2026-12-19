import { renderOg, ogSize, ogContentType } from "@/lib/og";
import { getIndustryPage, industryPages } from "@/content/seo-pages";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global AI lead automation by industry";

export function generateStaticParams() {
  return industryPages.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getIndustryPage((await params).slug);
  return renderOg({ eyebrow: p ? `AI lead automation · ${p.name}` : "Industries", title: p?.title ?? "MGRS Global" });
}
