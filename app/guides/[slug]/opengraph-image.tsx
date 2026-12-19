import { renderOg, ogSize, ogContentType } from "@/lib/og";
import { getGuide, guides } from "@/content/seo-pages";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global guide";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  return renderOg({ eyebrow: g ? `Guide · ${g.readMinutes} min read` : "Guides", title: g?.title ?? "MGRS Global" });
}
