import type { Metadata } from "next";
import { LightZone } from "@/components/sections/LightZone";
import { breadcrumbs } from "@/lib/seo";
import { Briefcase, CalendarDays, Clock, MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead, CardGrid, Tbc } from "@/components/sections/Blocks";
import { DiamondList } from "@/components/brand/Diamond";
import { Reveal } from "@/components/motion/Reveal";
import { ApplyForm } from "@/components/forms/ApplyForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { culture, jobs } from "@/content/jobs";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join MGRS Global in Hyderabad. Open roles and internships in sales, growth and technology.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  const open = jobs.filter((j) => j.published);
  const confirmed = open.filter((j) => j.confirmed);

  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Careers", path: "/careers" }])} />
      {confirmed.length > 0 && (
        <JsonLd
          data={confirmed.map((j) => ({
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: j.title,
            description: `<p>${j.summary}</p><ul>${j.responsibilities.map((r) => `<li>${r}</li>`).join("")}</ul>`,
            datePosted: j.datePosted,
            employmentType: j.type === "Internship" ? "INTERN" : j.type === "Contract" ? "CONTRACTOR" : "FULL_TIME",
            hiringOrganization: { "@type": "Organization", name: site.name, sameAs: site.url, logo: `${site.url}/brand/logo-512.png` },
            jobLocation: {
              "@type": "Place",
              address: {
                "@type": "PostalAddress",
                streetAddress: site.address.street,
                addressLocality: site.address.locality,
                addressRegion: site.address.region,
                postalCode: site.address.postalCode,
                addressCountry: site.address.countryCode,
              },
            },
          }))}
        />
      )}
      <PageHero
        eyebrow="Careers"
        title="Build what's next with us."
        lead="We're a young team in Kondapur, Hyderabad, building AI products and software for growing businesses."
      />

      <LightZone>
      <Section labelledBy="culture-title">
        <SectionHead id="culture-title" eyebrow="Culture" title="What it's like here." />
        <CardGrid items={culture} />
      </Section>
      </LightZone>

      <Section id="roles" labelledBy="roles-title">
        <SectionHead id="roles-title" eyebrow="Open roles" title={open.length ? "Current openings." : "No open roles right now."} />
        <div className="mt-12 space-y-3">
          {open.map((j) => (
            <Reveal key={j.id}>
              <article className="card p-6 md:p-10" aria-labelledby={`job-${j.id}`}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <h3 id={`job-${j.id}`} className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                    {j.title} {!j.confirmed && <Tbc>Confirm details</Tbc>}
                  </h3>
                  <a href="#apply" className="rounded-full bg-signal px-5 py-2.5 text-[15px] font-semibold text-ink">
                    Apply
                  </a>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2 text-[14px]">
                  {[
                    { icon: Briefcase, v: j.type },
                    { icon: MapPin, v: j.location },
                    { icon: CalendarDays, v: `Starts ${j.start}` },
                    ...(j.duration ? [{ icon: Clock, v: j.duration }] : []),
                  ].map((m) => (
                    <li key={m.v} className="inline-flex items-center gap-2 rounded-full border border-line-dark px-3 py-1.5 text-muted-dark">
                      <m.icon className="size-4 text-champagne" aria-hidden /> {m.v}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 max-w-3xl text-muted-dark">{j.summary}</p>
                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  <div>
                    <h4 className="mb-4 font-bold text-white">What you&apos;ll do</h4>
                    <DiamondList items={j.responsibilities} className="text-[15px] text-muted-dark" />
                  </div>
                  <div>
                    <h4 className="mb-4 font-bold text-white">What we&apos;re looking for</h4>
                    <DiamondList items={j.requirements} className="text-[15px] text-muted-dark" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
          <p className="pt-4 text-muted-dark-2">
            Don&apos;t see your role? Send your CV anyway — we&apos;re always happy to meet good people.
          </p>
        </div>
      </Section>

      <LightZone>
      <Section id="apply" labelledBy="apply-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHead id="apply-title" eyebrow="Apply" title="Send us your CV." lead="PDF or Word, up to 5 MB. We read every application." />
          <div className="card p-6 md:p-10">
            <ApplyForm roles={[...open.map((j) => j.title), "General application"]} />
          </div>
        </div>
      </Section>
      </LightZone>
    </>
  );
}
