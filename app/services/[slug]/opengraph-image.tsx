import { renderOg, ogSize, ogContentType } from "@/lib/og";
import { getService, services } from "@/content/services";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global service";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  return renderOg({ eyebrow: s?.eyebrow ?? "Services", title: s?.title ?? "MGRS Global" });
}
