import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { Eyebrow, Diamond } from "@/components/brand/Diamond";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { cn } from "@/lib/utils";

/** "Everything we do" bento grid (CLAUDE.md §6.7). Micro-animations are CSS-only. */
export function BentoServices() {
  return (
    <section id="services" aria-labelledby="bento-title" className="section scroll-mt-20 border-t border-line-dark">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <Eyebrow>Everything we do</Eyebrow>
          <h2 id="bento-title" className="h2 mt-5">
            One partner for leads, software and talent.
          </h2>
        </Reveal>

        <div className="mt-12 grid auto-rows-[minmax(250px,auto)] gap-3 md:grid-cols-6">
          <Tile href="/product" title="AI Lead Automation" text="Capture, call, qualify and follow up every Meta lead — automatically." className="md:col-span-4 md:row-span-2" big>
            <MiniPipeline />
          </Tile>
          <Tile href="/services/meta-ads" title="Meta Ads Management" text="Facebook & Instagram campaigns optimised for qualified leads." className="md:col-span-2">
            <AdStack />
          </Tile>
          <Tile href="/services/creatives" title="Creatives & Video" text="Scroll-stopping ads and short vertical videos." className="md:col-span-2">
            <VideoReel />
          </Tile>
          <Tile href="/services/software-development" title="Software & App Development" text="Web apps, Android & iOS apps, custom software." className="md:col-span-2">
            <CodeToApp />
          </Tile>
          <Tile href="/services/it-staffing" title="IT Staffing" text="Contract, contract-to-hire, permanent and dedicated teams." className="md:col-span-2">
            <TeamShuffle />
          </Tile>
          <Tile href="/services/it-staffing#consulting" title="Tech Consulting" text="Architecture, roadmaps and build-vs-buy advice." className="md:col-span-2">
            <DiamondArch />
          </Tile>
        </div>
      </div>
    </section>
  );
}

function Tile({
  href,
  title,
  text,
  className,
  children,
  big,
}: {
  href: string;
  title: string;
  text: string;
  className?: string;
  children: React.ReactNode;
  big?: boolean;
}) {
  return (
    <Reveal className={cn("h-full", className)}>
      <SpotlightCard className="h-full">
        <Link href={href} className="relative flex h-full flex-col p-6 md:p-7">
          <div className={cn("relative mb-6 flex-1", big ? "min-h-[260px]" : "min-h-[120px]")}>{children}</div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h3 className={cn("font-extrabold tracking-tight text-white", big ? "text-3xl md:text-4xl" : "text-xl")}>{title}</h3>
              <p className="mt-1.5 text-[15px] text-muted-dark-2">{text}</p>
            </div>
            <span className="grid size-10 flex-none place-items-center rounded-full border border-line-dark text-white transition-all duration-300 group-hover/spot:rotate-45 group-hover/spot:border-signal group-hover/spot:bg-signal group-hover/spot:text-ink">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </div>
        </Link>
      </SpotlightCard>
    </Reveal>
  );
}

function MiniPipeline() {
  const stages = ["Meta lead", "AI call", "WhatsApp", "Dashboard"];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-6" aria-hidden>
      <div className="relative mx-2">
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line-dark" />
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 overflow-hidden">
          <div className="h-full w-1/3 animate-[slide_2.8s_linear_infinite] bg-gradient-to-r from-transparent via-signal to-transparent" />
        </div>
        <div className="relative flex justify-between">
          {stages.map((s, i) => (
            <div key={s} className="flex flex-col items-center gap-3">
              <span
                className="grid size-12 rotate-45 place-items-center rounded-lg border border-line-dark bg-ink transition-colors duration-500 group-hover/spot:border-signal/60 md:size-16"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className="size-2.5 bg-signal" />
              </span>
              <span className="mt-2 text-[12px] font-semibold text-muted-dark md:text-[13px]">{s}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto flex gap-2">
        {["Budget ✓", "Timeline ✓", "Interested ✓"].map((t, i) => (
          <span key={t} className="rounded-full border border-line-dark px-3 py-1 text-[12px] text-muted-dark-2 transition-colors duration-500 group-hover/spot:border-signal/40 group-hover/spot:text-white" style={{ transitionDelay: `${200 + i * 100}ms` }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function AdStack() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      {[2, 1, 0].map((i) => (
        <div
          key={i}
          data-i={i}
          className="bento-ad absolute h-28 w-24 rounded-xl border border-line-dark bg-ink p-2 shadow-xl"
        >
          <div className={cn("h-14 rounded-md", i === 0 ? "bg-signal/80" : "bg-ink-3")} />
          <div className="mt-2 h-1.5 w-3/4 rounded bg-ink-3" />
          <div className="mt-1 h-1.5 w-1/2 rounded bg-ink-3" />
          <div className="mt-2 h-3 rounded bg-white/80 text-[7px] font-bold leading-3 text-ink">&nbsp;Sign up</div>
        </div>
      ))}
    </div>
  );
}

function VideoReel() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-2 overflow-hidden" aria-hidden>
      {[0, 1, 2].map((i) => (
        <div key={i} className={cn("relative h-28 w-16 overflow-hidden rounded-lg border border-line-dark", i === 1 ? "scale-110" : "opacity-70")}>
          <div className="absolute inset-0 animate-[reel_6s_linear_infinite] bg-[linear-gradient(180deg,#1C1C1F,#2A2A2D_30%,#FF4F1F_55%,#1C1C1F_80%,#2A2A2D)] bg-[length:100%_300%]" style={{ animationDelay: `${i * -2}s` }} />
          <Play className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 fill-white text-white" />
        </div>
      ))}
      <span className="absolute bottom-0 font-mono text-[10px] text-muted-dark-2">[placeholder reels]</span>
    </div>
  );
}

function CodeToApp() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="relative h-28 w-44">
        <div className="absolute inset-0 rounded-xl border border-line-dark bg-ink p-3 font-mono text-[10px] leading-4 transition-opacity duration-500 group-hover/spot:opacity-0">
          <p><span className="text-signal">const</span> <span className="text-white">app</span> = build(</p>
          <p className="pl-3 text-muted-dark-2">{"{ web, ios, android }"}</p>
          <p>);</p>
          <p className="text-muted-dark-2">{"// ship it"}</p>
        </div>
        <div className="absolute inset-0 flex flex-col gap-1.5 rounded-xl border border-line-dark bg-white p-3 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100">
          <div className="flex items-center gap-1.5"><Diamond size={6} /><span className="h-1.5 w-12 rounded bg-ink/80" /></div>
          <div className="h-8 rounded-md bg-signal/90" />
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-6 rounded bg-ink/10" /><div className="h-6 rounded bg-ink/10" /><div className="h-6 rounded bg-ink/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

function TeamShuffle() {
  const people = ["FE", "BE", "QA", "UX"];
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="relative h-24 w-48">
        {people.map((p, i) => (
          <div
            key={p}
            className="bento-person absolute top-2 grid h-20 w-14 place-items-center rounded-xl border border-line-dark bg-ink"
            style={{ zIndex: 4 - i, transitionDelay: `${i * 50}ms` }}
            data-i={i}
          >
            <span className="grid size-8 place-items-center rounded-full bg-ink-3 text-[11px] font-bold text-white">{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DiamondArch() {
  return (
    <svg viewBox="0 0 200 110" className="absolute inset-0 m-auto h-full max-h-32 w-full" aria-hidden>
      <g stroke="#2A2A2D" strokeWidth="1.5" fill="none">
        <path d="M100 22 L45 60 M100 22 L155 60 M45 60 L100 92 M155 60 L100 92 M45 60 L155 60" className="transition-[stroke] duration-500 group-hover/spot:stroke-[#FF4F1F]" />
      </g>
      {[
        [100, 22, true],
        [45, 60, false],
        [155, 60, false],
        [100, 92, false],
      ].map(([x, y, hot], i) => (
        <rect key={i} x={(x as number) - 7} y={(y as number) - 7} width="14" height="14" transform={`rotate(45 ${x} ${y})`} fill={hot ? "#FF4F1F" : "#1C1C1F"} stroke="#55554F" />
      ))}
    </svg>
  );
}
