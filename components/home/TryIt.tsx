import { CallDemo } from "@/components/sections/CallDemo";
import { Diamond } from "@/components/brand/Diamond";

/** Light panel with a "dome" card holding the interactive call demo. */
export function TryIt() {
  return (
    <section id="call-demo" aria-labelledby="try-title" className="light-panel scroll-mt-24 py-20 md:py-28">
      <div className="container-x">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[28px] bg-white p-3 shadow-[0_30px_80px_-40px_rgb(10_10_11/0.35)] md:p-4">
          {/* dome */}
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[640px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,#FFD9C9,#FFF1EA_60%,transparent)]" />
          <div className="relative px-4 pb-8 pt-10 text-center">
            <span className="mx-auto grid size-10 place-items-center rounded-xl bg-signal">
              <Diamond size={12} color="#0A0A0B" />
            </span>
            <h2 id="try-title" className="h2 mt-6">Hear it for yourself.</h2>
            <p className="mt-3 text-[15px] text-muted">Pick a scenario and a language, then press play. Sample AI voices in 5 languages.</p>
          </div>
          <div className="relative rounded-[22px] bg-ink p-4 md:p-7">
            <CallDemo bare />
          </div>
        </div>
      </div>
    </section>
  );
}
