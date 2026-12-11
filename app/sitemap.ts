import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { solutions, industryPages, guides } from "@/content/seo-pages";

const updated = new Date("2026-12-11");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: [string, number][] = [
    ["", 1], ["/product", 0.95], ["/pricing", 0.85], ["/industries", 0.8], ["/services", 0.8], ["/demo", 0.8],
    ["/guides", 0.7], ["/contact", 0.7], ["/about", 0.6], ["/careers", 0.5],
    ["/privacy-policy", 0.2], ["/terms", 0.2], ["/cookie-policy", 0.2],
  ];
  const at = (path: string, priority: number, lastModified = updated) => ({ url: `${site.url}${path}`, lastModified, priority });
  return [
    ...routes.map(([p, pr]) => at(p, pr)),
    ...solutions.map((s) => at(`/solutions/${s.slug}`, 0.9)),
    ...industryPages.map((s) => at(`/industries/${s.slug}`, 0.8)),
    ...services.map((s) => at(`/services/${s.slug}`, 0.7)),
    ...guides.map((g) => at(`/guides/${g.slug}`, 0.6, new Date(g.published))),
  ];
}
