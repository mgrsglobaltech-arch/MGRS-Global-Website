import { Eyebrow } from "@/components/brand/Diamond";
import { cn } from "@/lib/utils";

/** Standard inner-page hero: eyebrow, H1, lead, optional actions, single orange light source. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  className,
  aside,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  aside?: React.ReactNode;
}) {
  return (
    <section className={cn("noise relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44", className)}>
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div aria-hidden className="glow absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2" />
      <div className={cn("container-x relative", aside && "grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]")}>
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="h1 mt-6 max-w-5xl !text-[clamp(42px,6.5vw,92px)]">{title}</h1>
          {lead && <p className="lead mt-7 max-w-2xl">{lead}</p>}
          {children && <div className="mt-10 flex flex-wrap items-center gap-3">{children}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}

/** Phase-1 placeholder block for sections still to be built. */
export function PlaceholderSection({ title, note }: { title: string; note?: string }) {
  return (
    <section className="container-x pb-20">
      <div className="card grid min-h-48 place-items-center border-dashed p-10 text-center">
        <div>
          <p className="h3">{title}</p>
          {note && <p className="mt-2 text-sm text-muted-dark-2">{note}</p>}
        </div>
      </div>
    </section>
  );
}
