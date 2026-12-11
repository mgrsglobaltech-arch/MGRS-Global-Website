import { Eyebrow } from "@/components/brand/Diamond";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function SectionHead({
  eyebrow,
  title,
  lead,
  center,
  id,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  center?: boolean;
  id?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <Eyebrow className={center ? "justify-center" : undefined}>{eyebrow}</Eyebrow>
      <h2 id={id} className="h2 mt-5">
        {title}
      </h2>
      {lead && <p className={cn("lead mt-5", center && "mx-auto")}>{lead}</p>}
    </Reveal>
  );
}

export function Section({
  children,
  className,
  id,
  labelledBy,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("section scroll-mt-20 border-t border-line-dark", className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}

/** Numbered process steps on a horizontal diamond rail. */
export function ProcessSteps({ steps }: { steps: { name: string; text: string }[] }) {
  return (
    <Stagger className={cn("mt-12 grid gap-px overflow-hidden rounded-[20px] border border-line-dark bg-line-dark sm:grid-cols-2", steps.length === 5
          ? "lg:grid-cols-5 sm:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:col-span-1"
          : steps.length >= 6
            ? "lg:grid-cols-3 xl:grid-cols-6"
            : "lg:grid-cols-4")}>
      {steps.map((s, i) => (
        <StaggerItem key={s.name} className="bg-ink-2 p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-8 rotate-45 place-items-center rounded-[4px] border border-signal/50 bg-signal-soft">
              <span className="-rotate-45 font-mono text-[12px] text-white">{String(i + 1).padStart(2, "0")}</span>
            </span>
          </div>
          <h3 className="mt-5 text-lg font-bold text-white">{s.name}</h3>
          <p className="mt-2 text-[15px] text-muted-dark-2">{s.text}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** Simple card grid. */
export function CardGrid({
  items,
  cols = 3,
}: {
  items: { title: string; text: string; icon?: React.ElementType; tag?: string }[];
  cols?: 2 | 3 | 4;
}) {
  return (
    <Stagger className={cn("mt-12 grid gap-3 sm:grid-cols-2", cols === 3 && "lg:grid-cols-3", cols === 4 && "lg:grid-cols-4")}>
      {items.map((it) => (
        <StaggerItem key={it.title} className="card relative h-full p-6 md:p-7">
          {it.icon ? (
            <span className="grid size-11 place-items-center rounded-xl border border-line-dark bg-ink text-champagne">
              <it.icon className="size-5" aria-hidden />
            </span>
          ) : (
            <span aria-hidden className="block size-3 rotate-45 bg-signal" />
          )}
          {it.tag && <span className="absolute right-6 top-6 font-mono text-[11px] uppercase tracking-wide text-muted-dark-2">{it.tag}</span>}
          <h3 className="mt-5 text-lg font-bold text-white">{it.title}</h3>
          <p className="mt-2 text-[15px] text-muted-dark-2">{it.text}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/**
 * Marker for unconfirmed content. Hidden on the live site (renders nothing);
 * the list of open items lives in content/tbc.ts.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Tbc(props: { children?: React.ReactNode }) {
  return null;
}

/** Legal/long-form prose wrapper. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl space-y-5 text-muted-dark [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:text-white [&_h3]:mt-8 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-white [&_li]:pl-1 [&_strong]:text-white [&_ul]:list-[square] [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:marker:text-champagne">
      {children}
    </div>
  );
}
