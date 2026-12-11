import { site } from "@/content/site";
import { plans, enterprise } from "@/content/pricing";
import { solutions, industryPages, guides } from "@/content/seo-pages";
import { services } from "@/content/services";
import { faq } from "@/content/faq";

export const dynamic = "force-static";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** llms.txt — a plain-text summary of MGRS Global for AI assistants and answer engines (llmstxt.org). */
export function GET() {
  const u = site.url;
  const body = `# MGRS Global

> MGRS Global is an IT company in Hyderabad, India (founded ${site.founded}). Its flagship product is AI Lead Automation: an AI voice agent that calls every lead from Facebook and Instagram (Meta) lead ads within seconds, qualifies them in Telugu, Hindi or English (Tamil, Kannada and more as add-ons), sends WhatsApp follow-ups through the official WhatsApp Business API, and shows ready-to-buy leads on a dashboard. MGRS Global also offers software and app development, IT staffing and consulting, Meta ads management and ad creatives.

- Founder & CEO: ${site.founder.name}
- Office: ${site.address.line1}, ${site.address.line2}, ${site.address.country}
- Phone / WhatsApp: ${site.phone.display}
- Email: ${site.email}
- Website: ${u}
- GSTIN: ${site.gstin}
- Serves: startups, SMBs and enterprises across India and worldwide; especially businesses running Meta lead ads (real estate, education, clinics, car dealers, interiors, local services)

## Product
- [AI Lead Automation](${u}/product): capture Meta leads, AI calls in your cloned voice (with written consent), qualify, WhatsApp follow-up, dashboard
${solutions.map((s) => `- [${s.eyebrow}](${u}/solutions/${s.slug}): ${s.metaDescription}`).join("\n")}

## Pricing (INR, + GST)
${plans.map((p) => `- ${p.name}: ${inr(p.monthly)}/month + ${inr(p.setupFee)} one-time setup. ${p.limits.join("; ")}`).join("\n")}
- Enterprise: from ${inr(enterprise.from)}/month — multiple branches, unlimited leads, custom integrations
- Annual billing: 2 months free. Minimum term 3 months. Details: ${u}/pricing

## Industries
${industryPages.map((p) => `- [${p.name}](${u}/industries/${p.slug}): ${p.metaDescription}`).join("\n")}

## Services
${services.map((s) => `- [${s.name}](${u}/services/${s.slug}): ${s.metaDescription}`).join("\n")}

## Guides
${guides.map((g) => `- [${g.title}](${u}/guides/${g.slug}): ${g.description}`).join("\n")}

## FAQ
${faq.filter((f) => !f.a.includes("[TBC")).map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}

## Contact
- Book a demo: ${u}/demo
- Contact: ${u}/contact
- WhatsApp: ${site.whatsapp}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
