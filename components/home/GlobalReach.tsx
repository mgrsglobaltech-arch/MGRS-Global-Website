import { Diamond } from "@/components/brand/Diamond";
import { DotGlobe } from "./DotGlobe";

const LINE = "Built in Hyderabad, for growing businesses everywhere.";

/** Heading whose words light up as it scrolls by, over a dotted world globe with arcs flying out from Hyderabad. */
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
      <div className="relative mx-auto -mt-2 w-[118%] max-w-[880px] -translate-x-[7.6%] md:mt-2 md:w-full md:translate-x-0">
        <div className="relative -mb-[22%] aspect-square [mask-image:linear-gradient(to_bottom,black_60%,transparent_86%)]">
          <DotGlobe className="absolute inset-0 size-full" />
        </div>
      </div>
      <p className="container-x relative z-10 pb-4 text-center text-[14px] text-muted-dark-2">
        <span className="font-semibold text-white">Based in Hyderabad</span> · working with businesses across India and worldwide
      </p>
    </section>
  );
}
