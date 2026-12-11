import { cn } from "@/lib/utils";

type LogoProps = {
  /** Font size of "mgrs" in px. */
  size?: number;
  showGlobal?: boolean;
  /** true = for dark backgrounds (white wordmark). */
  dark?: boolean;
  className?: string;
};

/** "Signal" wordmark — CLAUDE.md §3. Lowercase, diamond never recoloured. */
export function Logo({ size = 34, showGlobal = false, dark = true, className }: LogoProps) {
  const ink = dark ? "#FFFFFF" : "#0B0A09";
  return (
    <span
      role="img"
      aria-label="MGRS Global"
      className={cn("inline-flex flex-col items-center select-none", className)}
    >
      <span className="inline-flex items-end" aria-hidden="true">
        <span
          style={{
            fontSize: size,
            fontWeight: 800,
            letterSpacing: "-0.05em",
            lineHeight: 0.82,
            color: ink,
            fontFamily: "var(--font-jakarta)",
          }}
        >
          mgrs
        </span>
        <span
          style={{
            width: size * 0.19,
            height: size * 0.19,
            background: "#FF4F1F",
            transform: "rotate(45deg)",
            marginLeft: size * 0.1,
            marginBottom: size * 0.04,
            flex: "none",
          }}
        />
      </span>
      {showGlobal && (
        <span
          aria-hidden="true"
          style={{
            fontSize: size * 0.144,
            fontWeight: 600,
            letterSpacing: "0.62em",
            marginLeft: "0.62em",
            // Line-height 0.82 puts the baseline at the box bottom; the "g" descender
            // hangs 0.22em below. Reference places GLOBAL cap-tops ≈0.24em under the baseline.
            marginTop: size * 0.215,
            color: ink,
            lineHeight: 1,
            fontFamily: "var(--font-jakarta)",
          }}
        >
          GLOBAL
        </span>
      )}
    </span>
  );
}

/** Monogram m◆ — white on Ink rounded square (app icon / social). */
export function Monogram({ size = 64, className }: { size?: number; className?: string }) {
  return (
    <span
      role="img"
      aria-label="MGRS Global"
      className={cn("inline-flex items-center justify-center bg-ink", className)}
      style={{ width: size, height: size, borderRadius: size * 0.22 }}
    >
      <span className="inline-flex items-end" aria-hidden="true">
        <span
          style={{
            fontSize: size * 0.5,
            fontWeight: 800,
            letterSpacing: "-0.05em",
            lineHeight: 0.82,
            color: "#fff",
          }}
        >
          m
        </span>
        <span
          style={{
            width: size * 0.1,
            height: size * 0.1,
            background: "#FF4F1F",
            transform: "rotate(45deg)",
            marginLeft: size * 0.05,
            marginBottom: size * 0.02,
          }}
        />
      </span>
    </span>
  );
}
