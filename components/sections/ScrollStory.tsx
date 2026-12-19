"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/brand/Diamond";
import { StoryMock, storySteps } from "./StoryMock";
import { useMediaQuery, useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/** "From ad click to customer" — pinned on desktop (GSAP), swipe carousel on mobile. CLAUDE.md §6.2 */
export function ScrollStory() {
  const desktop = useMediaQuery("(min-width: 1024px)");
  const reduced = useReducedMotion();
  const pin = desktop && !reduced;
  const [step, setStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<{ kill: () => void; start: number; end: number } | null>(null);

  useEffect(() => {
    if (!pin || !sectionRef.current || !stageRef.current) return;
    let cancelled = false;
    const refreshTimers: number[] = [];
    let resizeObs: ResizeObserver | null = null;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      triggerRef.current = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * 1.6}`,
        pin: stageRef.current,
        scrub: true,
        onUpdate: (self) => setStep(Math.min(4, Math.floor(self.progress * 5))),
      });
      const refresh = () => ScrollTrigger.refresh();
      refreshTimers.push(window.setTimeout(refresh, 700), window.setTimeout(refresh, 2000));
      document.fonts?.ready.then(() => !cancelled && refresh());
      let debounce = 0;
      let lastH = 0;
      resizeObs = new ResizeObserver(([e]) => {
        const h = Math.round(e.contentRect.height);
        if (Math.abs(h - lastH) < 2) return;
        lastH = h;
        clearTimeout(debounce);
        debounce = window.setTimeout(refresh, 250);
      });
      resizeObs.observe(document.querySelector("main") ?? document.body);
    })();
    return () => {
      cancelled = true;
      refreshTimers.forEach((t) => clearTimeout(t));
      resizeObs?.disconnect();
      triggerRef.current?.kill();
      triggerRef.current = null;
    };
  }, [pin]);

  const goTo = (i: number) => {
    const t = triggerRef.current;
    if (t) {
      const y = t.start + ((t.end - t.start) * (i + 0.5)) / 5;
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
      if (lenis) lenis.scrollTo(y);
      else window.scrollTo({ top: y, behavior: "smooth" });
    } else setStep(i);
  };

  return (
    <section id="how-it-works" aria-labelledby="story-title" className="relative scroll-mt-20 overflow-x-clip border-t border-line-dark">
      <div ref={sectionRef}>
        <div ref={stageRef} className={cn("relative", pin && "flex min-h-screen items-center")}>
          <div aria-hidden className="glow absolute left-[55%] top-1/2 h-[600px] w-[600px] -translate-y-1/2" />
          <div className="container-x relative w-full py-20 lg:py-0">
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20 [&>*]:min-w-0">
              <div>
                <Eyebrow>How it works</Eyebrow>
                <h2 id="story-title" className="h2 mt-5">
                  From ad click to customer.
                </h2>
                <p className="lead mt-5 max-w-md">Five steps, fully automatic. Here&apos;s what happens to every single lead.</p>

                {/* Desktop / reduced-motion vertical stepper */}
                <ol className="mt-10 hidden space-y-1 lg:block" role="tablist" aria-label="Steps">
                  {storySteps.map((s, i) => (
                    <li key={s.name}>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={step === i}
                        onClick={() => goTo(i)}
                        className="group flex w-full gap-5 rounded-2xl p-3 text-left transition-colors hover:bg-white/[0.03]"
                      >
                        <span className="relative flex flex-col items-center pt-1">
                          <span
                            className={cn(
                              "size-3 rotate-45 transition-all duration-500",
                              i <= step ? "bg-signal" : "border border-muted-dark-2 bg-transparent",
                              i === step && "scale-125 shadow-[0_0_18px_rgb(255_79_31/0.7)]",
                            )}
                          />
                        </span>
                        <span className="flex-1">
                          <span className={cn("block text-lg font-bold transition-colors", i === step ? "text-white" : "text-muted-dark-2")}>
                            <span className="mr-2 font-mono text-[13px] font-normal text-muted-dark-2">0{i + 1}</span>
                            {s.name}
                          </span>
                          <span
                            className={cn(
                              "grid transition-[grid-template-rows,opacity] duration-500",
                              i === step ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                            )}
                          >
                            <span className="overflow-hidden">
                              <span className="block pt-1.5 font-semibold text-white">{s.title}</span>
                              <span className="block pt-1 text-[16px] text-muted-dark">{s.text}</span>
                            </span>
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="hidden lg:block">
                <StoryMock step={step} />
              </div>

              {/* Mobile: swipeable step carousel */}
              <MobileCarousel />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const GAP = 16;

function MobileCarousel() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setActive(Math.round(el.scrollLeft / (el.clientWidth + GAP)));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => track.current?.scrollTo({ left: i * (track.current.clientWidth + GAP), behavior: "smooth" });

  return (
    <div className="lg:hidden">
      <div className="mb-4 flex gap-1.5" role="tablist" aria-label="Steps">
        {storySteps.map((s, i) => (
          <button
            key={s.name}
            role="tab"
            aria-selected={active === i}
            aria-label={`Step ${i + 1}: ${s.name}`}
            onClick={() => go(i)}
            className="flex-1 py-2"
          >
            <span className={cn("block h-1 rounded-full transition-colors", i <= active ? "bg-signal" : "bg-ink-3")} />
          </button>
        ))}
      </div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {storySteps.map((s, i) => (
          <div key={s.name} className="w-full flex-none snap-start">
            <p className="font-mono text-[13px] text-champagne">0{i + 1} · {s.name}</p>
            <h3 className="h3 mt-2">{s.title}</h3>
            <p className="mt-2 text-[16px] text-muted-dark">{s.text}</p>
            <div className="mt-5">{Math.abs(active - i) <= 1 ? <StoryMock step={i} /> : <div className="h-[440px]" />}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
