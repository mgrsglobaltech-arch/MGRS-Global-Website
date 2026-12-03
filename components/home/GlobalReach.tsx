import { Diamond } from "@/components/brand/Diamond";

const LINE = "Built in Hyderabad, for growing businesses everywhere.";

/** Heading whose words light up as it scrolls by, over a slowly turning dotted planet. */
export function GlobalReach() {
  const words = LINE.split(" ");
  return (
    <section aria-labelledby="reach-title" className="relative overflow-hidden pt-24 md:pt-32">
      <div className="container-x relative z-10 text-center">
        <span className="pill">
          <Diamond size={6} /> One partner · Leads · Software · Talent
        </span>
        <h2 id="reach-title" className="mx-auto mt-8 max-w-4xl text-[clamp(36px,5.4vw,76px)] font-extrabold leading-[1.02] tracking-[-0.04em]">
          {words.map((w, i) => (
            <span key={i} className="sw-word" style={{ ["--p" as string]: i / (words.length - 1) }}>
              {w}{i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h2>
      </div>
      <DottedPlanet />
    </section>
  );
}

function DottedPlanet() {
  return (
    <div aria-hidden className="relative mx-auto -mt-4 aspect-[2/1] w-[160%] max-w-none -translate-x-[18.75%] md:mt-0 md:w-full md:max-w-[1200px] md:translate-x-0">
      <svg viewBox="0 0 1000 500" className="absolute inset-0 size-full">
        <defs>
          <pattern id="planet-dots" width="14.4" height="14.4" patternUnits="userSpaceOnUse">
            <circle cx="7.2" cy="7.2" r="2.1" fill="#E8E6E1" />
          </pattern>
          <clipPath id="planet-clip">
            <circle cx="500" cy="560" r="430" />
          </clipPath>
          <radialGradient id="planet-shade" cx="0.5" cy="0.1" r="0.75">
            <stop offset="0" stopColor="#0A0A0B" stopOpacity="0.05" />
            <stop offset="0.55" stopColor="#0A0A0B" stopOpacity="0.55" />
            <stop offset="1" stopColor="#0A0A0B" stopOpacity="1" />
          </radialGradient>
          <radialGradient id="planet-atmo" cx="0.5" cy="1" r="0.62">
            <stop offset="0.62" stopColor="#FF4F1F" stopOpacity="0" />
            <stop offset="0.7" stopColor="#FF4F1F" stopOpacity="0.55" />
            <stop offset="0.76" stopColor="#FFB08F" stopOpacity="0.35" />
            <stop offset="1" stopColor="#FF4F1F" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* atmosphere glow */}
        <ellipse cx="500" cy="560" rx="610" ry="610" fill="url(#planet-atmo)" />
        <g clipPath="url(#planet-clip)">
          <rect x="0" y="0" width="1000" height="500" fill="#121214" />
          <g className="planet-spin">
            <rect x="0" y="100" width="1600" height="420" fill="url(#planet-dots)" opacity="0.55" />
          </g>
          <circle cx="500" cy="560" r="430" fill="url(#planet-shade)" />
        </g>
        <circle cx="500" cy="560" r="436" fill="none" stroke="#FF4F1F" strokeOpacity="0.6" strokeWidth="18" style={{ filter: "blur(14px)" }} />
        <circle cx="500" cy="560" r="430" fill="none" stroke="#FFB08F" strokeOpacity="0.9" strokeWidth="2" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}
