import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * "AI voice core" — a glowing orb with orbiting rings and live voice bars.
 * Pure SVG + CSS (no WebGL); motion stops under prefers-reduced-motion.
 */
export function AiCore({ active = true, className }: { active?: boolean; className?: string }) {
  const id = useId().replace(/:/g, "");
  const bars = [0.45, 0.8, 1, 0.7, 0.95, 0.55, 0.35];
  return (
    <svg viewBox="0 0 200 200" className={cn("ai-core size-full overflow-visible", active && "is-active", className)} aria-hidden>
      <defs>
        <radialGradient id={`${id}-core`} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#FFD2BF" />
          <stop offset="0.35" stopColor="#FF7A4D" />
          <stop offset="0.75" stopColor="#FF4F1F" />
          <stop offset="1" stopColor="#8A2008" />
        </radialGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.45" stopColor="#FF4F1F" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FF4F1F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFB08F" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#FF4F1F" stopOpacity="0.15" />
          <stop offset="1" stopColor="#FFB08F" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      {/* glow */}
      <circle className="ai-pulse" cx="100" cy="100" r="92" fill={`url(#${id}-glow)`} />

      {/* outer orbit with satellite */}
      <g className="ai-spin" style={{ transformOrigin: "100px 100px" }}>
        <circle cx="100" cy="100" r="84" fill="none" stroke="#FFB08F" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 7" />
        <circle cx="184" cy="100" r="3.5" fill="#FFD2BF" />
      </g>

      {/* tilted rings */}
      <g className="ai-spin-rev" style={{ transformOrigin: "100px 100px" }}>
        <ellipse cx="100" cy="100" rx="70" ry="26" fill="none" stroke={`url(#${id}-ring)`} strokeWidth="1.6" transform="rotate(-28 100 100)" />
      </g>
      <g className="ai-spin-slow" style={{ transformOrigin: "100px 100px" }}>
        <ellipse cx="100" cy="100" rx="70" ry="26" fill="none" stroke={`url(#${id}-ring)`} strokeWidth="1.2" transform="rotate(38 100 100)" />
        <circle cx="160" cy="135" r="2.6" fill="#FF4F1F" transform="rotate(38 100 100)" />
      </g>

      {/* core sphere */}
      <circle cx="100" cy="100" r="44" fill={`url(#${id}-core)`} />
      <circle cx="100" cy="100" r="44" fill="none" stroke="#FFD2BF" strokeOpacity="0.5" strokeWidth="1" />
      <ellipse cx="86" cy="80" rx="16" ry="9" fill="#fff" opacity="0.28" transform="rotate(-25 86 80)" />

      {/* voice bars */}
      <g>
        {bars.map((h, i) => {
          const x = 100 + (i - (bars.length - 1) / 2) * 9;
          return (
            <rect
              key={i}
              className="ai-bar"
              x={x - 2}
              y={100 - 18 * h}
              width="4"
              height={36 * h}
              rx="2"
              fill="#0B0A09"
              style={{ transformOrigin: `${x}px 100px`, animationDelay: `${i * 0.11}s` }}
            />
          );
        })}
      </g>
    </svg>
  );
}
