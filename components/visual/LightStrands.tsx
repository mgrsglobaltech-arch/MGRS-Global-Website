import { useId } from "react";

/**
 * Many light strands converging on one point: "every lead, from every ad, into one pipeline".
 * Pure SVG + CSS (server-rendered, no JS). A few strands carry travelling light;
 * those are hidden under reduced motion. Render it in a 3:2 box; strands run off to the left
 * (overflow visible), so anchor the box to the right of the area it should fill.
 */
const VW = 900;
const VH = 600;
export const FOCUS = { x: 700, y: 300 };

// Deterministic pseudo-random so server and client agree.
function rand(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const strands = Array.from({ length: 56 }, (_, i) => {
  const t = i / 55;
  const y0 = -80 + t * (VH + 160) + (rand(i) - 0.5) * 30;
  const bend = 0.35 + rand(i + 99) * 0.35;
  const c1x = -260 + rand(i + 7) * 200;
  const c2x = FOCUS.x - 220 - rand(i + 3) * 120;
  const c2y = FOCUS.y + (y0 - FOCUS.y) * (0.12 + bend * 0.15);
  return {
    d: `M-900 ${y0.toFixed(1)} C ${c1x.toFixed(1)} ${y0.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${FOCUS.x} ${FOCUS.y}`,
    o: 0.18 + rand(i + 5) * 0.4,
    light: i % 8 === 3,
    dur: 2.4 + rand(i + 11) * 2.2,
    delay: -rand(i + 13) * 4,
  };
});

export function LightStrands({ className }: { className?: string }) {
  // Unique gradient ids: a duplicate id inside a display:none copy would blank this one.
  const uid = useId().replace(/:/g, "");
  const g = (n: string) => `${n}-${uid}`;
  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} className={className} style={{ overflow: "visible" }} aria-hidden>
      <defs>
        <linearGradient id={g("strand-g")} x1="0" x2="1">
          <stop offset="0" stopColor="#FF4F1F" stopOpacity="0" />
          <stop offset="0.55" stopColor="#FF4F1F" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFC2AA" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={g("strand-light-g")} x1="0" x2="1">
          <stop offset="0" stopColor="#FFE3D8" />
          <stop offset="1" stopColor="#FF4F1F" />
        </linearGradient>
        <radialGradient id={g("focus-g")}>
          <stop offset="0" stopColor="#FF4F1F" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FF4F1F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={FOCUS.x} cy={FOCUS.y} r="150" fill={`url(#${g("focus-g")})`} />
      {strands.map((s, i) => (
        <path key={i} d={s.d} className="strand" stroke={`url(#${g("strand-g")})`} strokeOpacity={s.o} />
      ))}
      {strands
        .filter((s) => s.light)
        .map((s, i) => (
          <path
            key={`l${i}`}
            d={s.d}
            pathLength={100}
            className="strand-light"
            stroke={`url(#${g("strand-light-g")})`}
            style={{ ["--d" as string]: `${s.dur}s`, ["--delay" as string]: `${s.delay}s` }}
          />
        ))}
    </svg>
  );
}
