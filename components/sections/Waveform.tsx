import { cn } from "@/lib/utils";

/** Animated voice waveform (CSS only; static under reduced motion). */
export function Waveform({ active, bars = 12, className }: { active: boolean; bars?: number; className?: string }) {
  return (
    <span className={cn("flex h-6 items-center gap-[3px]", className)} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={cn("w-[3px] origin-center rounded-full bg-signal", active ? "animate-wave" : "opacity-40")}
          style={{
            height: `${30 + ((i * 37) % 70)}%`,
            animationDelay: `${(i % 6) * 0.09}s`,
            transform: active ? undefined : "scaleY(0.3)",
          }}
        />
      ))}
    </span>
  );
}
