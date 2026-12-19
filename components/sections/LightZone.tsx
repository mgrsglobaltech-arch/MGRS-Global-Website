import { cn } from "@/lib/utils";

/** Ivory panel that flips the dark-theme tokens for everything inside it (see .theme-light in globals.css). */
export function LightZone({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("theme-light", className)}>{children}</div>;
}
