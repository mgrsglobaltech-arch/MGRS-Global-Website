import { cn } from "@/lib/utils";
import { Scramble } from "@/components/motion/Scramble";

/** The brand diamond — square rotated 45°. Used as bullet, marker, loader. */
export function Diamond({
  size = 10,
  className,
  color = "var(--color-signal)",
}: {
  size?: number;
  className?: string;
  color?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block flex-none rotate-45", className)}
      style={{ width: size, height: size, background: color }}
    />
  );
}

/** Eyebrow label with a diamond marker. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow", className)}>
      <Diamond size={7} />
      {typeof children === "string" ? <Scramble text={children} /> : children}
    </p>
  );
}

/** Diamond bullet list. */
export function DiamondList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Diamond size={7} className="mt-[0.6em]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
