import { renderOg, ogSize, ogContentType } from "@/lib/og";
import { getSolution, solutions } from "@/content/seo-pages";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global AI lead automation";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSolution((await params).slug);
  return renderOg({ eyebrow: s?.eyebrow ?? "AI Lead Automation", title: s?.title ?? "MGRS Global" });
}
