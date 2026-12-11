import Link from "next/link";
import { ArrowRight, Clapperboard, Code2, Megaphone, UsersRound } from "lucide-react";
import { services } from "@/content/services";

const icons: Record<string, React.ElementType> = {
  "software-development": Code2,
  "it-staffing": UsersRound,
  "meta-ads": Megaphone,
  creatives: Clapperboard,
};
const lines: Record<string, string> = {
  "software-development": "Web, Android & iOS apps and custom software.",
  "it-staffing": "Contract, contract-to-hire and permanent hires.",
  "meta-ads": "Facebook & Instagram lead campaigns.",
  creatives: "Ad creatives and short-form video.",
};

/** "Try other products" style row: the IT services, one line each. */
export function MoreFromMgrs() {
  return (
    <section id="services" aria-labelledby="more-title" className="section scroll-mt-24 border-t border-line-dark">
      <div className="container-x">
        <h2 id="more-title" className="h2 text-center">More from MGRS Global.</h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = icons[s.slug];
            return (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col rounded-[22px] border border-line-dark bg-ink-2 p-6 transition-colors hover:border-[#3b362f]">
                  <span className="grid size-11 place-items-center rounded-xl bg-champagne-soft text-champagne">
                    {Icon && <Icon className="size-5" aria-hidden />}
                  </span>
                  <h3 className="mt-6 text-[18px] font-bold">{s.name}</h3>
                  <p className="mt-2 flex-1 text-[15px] text-muted-dark-2">{lines[s.slug] ?? s.short}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-white">
                    Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
