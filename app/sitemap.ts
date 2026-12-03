import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: [string, number][] = [
    ["", 1], ["/product", 0.9], ["/pricing", 0.8], ["/services", 0.8], ["/demo", 0.8], ["/contact", 0.7],
    ["/about", 0.6], ["/careers", 0.5], ["/privacy-policy", 0.2], ["/terms", 0.2], ["/cookie-policy", 0.2],
  ];
  return [
    ...routes.map(([path, priority]) => ({ url: `${site.url}${path}`, lastModified: now, priority })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now, priority: 0.7 })),
  ];
}
