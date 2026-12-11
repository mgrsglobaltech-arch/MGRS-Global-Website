import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHead } from "@/components/sections/Blocks";

/** Internal-link grid used at the bottom of landing pages, industry pages and guides. */
export function RelatedLinks({
  title = "Keep exploring.",
  eyebrow = "Related",
  links,
}: {
  title?: string;
  eyebrow?: string;
  links: { href: string; label: string; text?: string }[];
}) {
  return (
    <Section labelledBy="related-title">
      <SectionHead id="related-title" eyebrow={eyebrow} title={title} />
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="card group flex h-full items-start justify-between gap-4 p-6 transition-colors hover:border-champagne/50"
            >
              <span>
                <span className="block font-bold text-white">{l.label}</span>
                {l.text && <span className="mt-1.5 block text-[15px] text-muted-dark-2">{l.text}</span>}
              </span>
              <ArrowUpRight className="size-5 flex-none text-muted-dark-2 transition-colors group-hover:text-champagne" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
