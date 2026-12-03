import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { footerNav, site } from "@/content/site";

export function Footer() {
  const socials = Object.entries(site.socials).filter(([, url]) => url);
  return (
    <footer className="relative overflow-hidden bg-ink">
      {/* Horizon wordmark — decorative; the real logo sits in the column below */}
      <div aria-hidden className="relative h-[clamp(170px,30vw,420px)] overflow-hidden border-t border-line-dark">
        <div className="horizon" />
        <div className="container-x relative flex h-full items-end justify-between pb-[5.5vw] font-extrabold lowercase leading-[0.8] text-white">
          {["m", "g", "r", "s"].map((l) => (
            <span key={l} className="text-[clamp(84px,19vw,300px)] tracking-[-0.05em]">{l}</span>
          ))}
          <span className="mb-[1.2vw] inline-block size-[clamp(16px,3.4vw,54px)] rotate-45 bg-signal" />
        </div>
      </div>
      <div className="container-x grid gap-14 border-t border-line-dark py-16 md:py-20 lg:grid-cols-[1.2fr_2fr]">
        <div className="space-y-6">
          <Logo size={44} showGlobal />
          <p className="max-w-xs text-[15px] text-muted-dark-2">{site.tagline}</p>
          <address className="space-y-1 text-[15px] not-italic text-muted-dark">
            <p>{site.address.line1}</p>
            <p>{site.address.line2}</p>
            <p>{site.address.country}</p>
          </address>
          <div className="space-y-1 text-[15px]">
            <p>
              <a href={`mailto:${site.email}`} className="text-white underline-offset-4 hover:underline">
                {site.email}
              </a>
            </p>
            <p>
              <a href={site.phone.tel} className="text-white underline-offset-4 hover:underline">
                {site.phone.display}
              </a>
            </p>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {footerNav.map((col) => (
            <div key={col.title}>
              <h2 className="mb-4 text-[13px] font-bold uppercase tracking-[0.2em] text-muted-dark-2">
                {col.title}
              </h2>
              <ul className="space-y-3 text-[15px]">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} prefetch={["/demo", "/contact", "/careers"].includes(l.href) ? false : undefined} className="text-muted-dark transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-line-dark">
        <div className="container-x flex flex-col gap-3 py-6 text-[13px] text-muted-dark-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.founded} MGRS Global. All rights reserved.</p>
          <div className="flex items-center gap-5">
            {socials.length === 0 ? (
              <span>Social links [TBC]</span>
            ) : (
              socials.map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-white">
                  {name}
                </a>
              ))
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
