"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Pause, Play, RotateCcw, PhoneCall, CheckCircle2 } from "lucide-react";
import { Eyebrow, Diamond } from "@/components/brand/Diamond";
import { Reveal } from "@/components/motion/Reveal";
import {
  availableAudio,
  callOutcomes,
  demoDuration,
  languages,
  scenarios,
  transcripts,
  type Lang,
  type Scenario,
} from "@/content/demo-data";
import { cn, EASE } from "@/lib/utils";

const BARS = 40;

/**
 * "Hear the AI agent" (CLAUDE.md §6.3).
 * Uses /audio/demo-{scenario}-{lang}.mp3 when present (Web Audio analyser drives the waveform).
 * Otherwise it speaks each line with the visitor's device voice for that language (Web Speech API),
 * and if the device has none, runs a silent timed simulation so the transcript still plays.
 */
/** `bare` renders just the demo (no section heading/padding), for embedding in another section. */
export function CallDemo({ bare = false }: { bare?: boolean } = {}) {
  const [scenario, setScenario] = useState<Scenario>("real-estate");
  const [lang, setLang] = useState<Lang>("en");
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);

  const lines = transcripts[scenario][lang];
  const duration = demoDuration(scenario, lang);
  const langInfo = languages.find((l) => l.id === lang)!;
  const ended = time >= duration;
  const activeIdx = lines.reduce((acc, l, i) => (time >= l.t ? i : acc), -1);
  const speaker = activeIdx >= 0 ? lines[activeIdx].who : null;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const barsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const timeRef = useRef(0);
  const listRef = useRef<HTMLOListElement>(null);

  const src = `/audio/demo-${scenario}-${lang}.mp3`;

  const hasAudio = availableAudio.includes(`demo-${scenario}-${lang}.mp3`);

  // Device-voice (speech synthesis) mode for languages without a recording.
  const [deviceVoice, setDeviceVoice] = useState<"unknown" | "yes" | "no">("unknown");
  const holdRef = useRef(Infinity); // clock may not pass this until the current line finishes speaking
  const spokenRef = useRef(-1);
  const useTts = !hasAudio && deviceVoice === "yes";

  useEffect(() => {
    if (hasAudio || typeof window === "undefined" || !("speechSynthesis" in window)) {
      setDeviceVoice(hasAudio ? "unknown" : "no");
      return;
    }
    const check = () => {
      const code = langInfo.bcp47.slice(0, 2);
      setDeviceVoice(speechSynthesis.getVoices().some((v) => v.lang.toLowerCase().startsWith(code)) ? "yes" : "no");
    };
    check();
    speechSynthesis.addEventListener("voiceschanged", check);
    return () => speechSynthesis.removeEventListener("voiceschanged", check);
  }, [hasAudio, langInfo.bcp47]);

  const reset = useCallback(() => {
    setPlaying(false);
    setTime(0);
    timeRef.current = 0;
    holdRef.current = Infinity;
    spokenRef.current = -1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) speechSynthesis.cancel();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  useEffect(reset, [scenario, lang, reset]);

  // Animation / clock loop.
  useEffect(() => {
    if (!playing) {
      barsRef.current.forEach((b) => b && (b.style.transform = "scaleY(0.12)"));
      return;
    }
    const data = new Uint8Array(64);
    lastRef.current = performance.now();
    const loop = (now: number) => {
      const dt = (now - lastRef.current) / 1000;
      lastRef.current = now;
      if (hasAudio && audioRef.current) {
        timeRef.current = audioRef.current.currentTime;
      } else {
        timeRef.current = Math.min(duration, holdRef.current, timeRef.current + dt);
      }
      setTime(timeRef.current);

      const analyser = analyserRef.current;
      if (hasAudio && analyser) analyser.getByteFrequencyData(data);
      for (let i = 0; i < BARS; i++) {
        let v: number;
        if (hasAudio && analyser) v = data[i % data.length] / 255;
        else {
          // Synthetic speech-like envelope, louder for the agent.
          const base = 0.25 + 0.45 * Math.abs(Math.sin(now / 160 + i * 0.55)) * Math.abs(Math.sin(now / 410 + i * 0.21));
          v = base * (speakingAt(timeRef.current) ? 1 : 0.15);
        }
        const b = barsRef.current[i];
        if (b) b.style.transform = `scaleY(${Math.max(0.08, Math.min(1, v * 1.4))})`;
      }
      if (timeRef.current >= duration) {
        setPlaying(false);
        return;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, hasAudio, duration]);

  // Simulated "is someone speaking" — gaps between lines.
  const speakingAt = (t: number) => {
    const i = lines.reduce((acc, l, idx) => (t >= l.t ? idx : acc), -1);
    if (i < 0) return false;
    const end = i + 1 < lines.length ? lines[i + 1].t - 0.4 : duration - 1;
    return t < end;
  };

  // Device-voice mode: speak each line as it becomes active; hold the clock until it finishes.
  useEffect(() => {
    if (!useTts || !playing || activeIdx < 0 || spokenRef.current === activeIdx) return;
    spokenRef.current = activeIdx;
    const line = lines[activeIdx];
    const next = lines[activeIdx + 1];
    holdRef.current = next ? next.t - 0.01 : duration - 0.01;
    const code = langInfo.bcp47.slice(0, 2);
    const voices = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(code));
    const u = new SpeechSynthesisUtterance(line.text);
    u.lang = langInfo.bcp47;
    u.voice = voices[line.who === "agent" ? 0 : Math.min(1, voices.length - 1)] ?? null;
    u.pitch = line.who === "lead" && voices.length < 2 ? 1.3 : 1;
    u.rate = 1.02;
    u.onend = () => {
      if (spokenRef.current !== activeIdx) return;
      holdRef.current = Infinity;
      timeRef.current = next ? Math.max(timeRef.current, next.t) : duration;
    };
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx, playing, useTts]);

  // Keep the active line in view inside the transcript box.
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-line="${activeIdx}"]`);
    if (el && listRef.current) {
      const box = listRef.current;
      const top = el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2;
      box.scrollTo({ top, behavior: "smooth" });
    }
  }, [activeIdx]);

  const toggle = async () => {
    if (ended) {
      reset();
      await new Promise((r) => setTimeout(r, 0));
    }
    if (hasAudio) {
      // (Re)create the element + analyser when the scenario/language changed.
      if (!audioRef.current || !audioRef.current.src.endsWith(src)) {
        audioRef.current?.pause();
        audioRef.current = new Audio(src);
        if (!ctxRef.current) {
          const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          ctxRef.current = new Ctx();
        }
        const source = ctxRef.current.createMediaElementSource(audioRef.current);
        const analyser = ctxRef.current.createAnalyser();
        analyser.fftSize = 128;
        source.connect(analyser);
        analyser.connect(ctxRef.current.destination);
        analyserRef.current = analyser;
      }
      if (playing) audioRef.current.pause();
      else {
        await ctxRef.current?.resume();
        await audioRef.current.play();
      }
    } else if (useTts && playing) {
      // Pausing: stop speaking; the current line is spoken again on resume.
      speechSynthesis.cancel();
      spokenRef.current = -1;
      holdRef.current = timeRef.current;
    } else if (useTts) {
      holdRef.current = Infinity;
    }
    setPlaying((p) => !p);
  };

  const seek = (t: number) => {
    timeRef.current = t;
    setTime(t);
    if (useTts) {
      speechSynthesis.cancel();
      spokenRef.current = -1;
      holdRef.current = Infinity;
    }
    if (audioRef.current) audioRef.current.currentTime = t;
  };

  const outcome = callOutcomes[scenario];
  const fmt = (s: number) => `0:${String(Math.floor(s)).padStart(2, "0")}`;

  return (
    <section
      id={bare ? undefined : "call-demo"}
      aria-labelledby={bare ? undefined : "call-title"}
      aria-label={bare ? "AI call demo" : undefined}
      className={bare ? "relative" : "section relative scroll-mt-20 overflow-hidden border-t border-line-dark"}
    >
      {!bare && <div aria-hidden className="glow absolute -left-40 top-20 h-[600px] w-[600px]" />}
      <div className={bare ? "relative" : "container-x relative"}>
        {!bare && (
        <Reveal className="max-w-3xl">
          <Eyebrow>Hear the AI agent</Eyebrow>
          <h2 id="call-title" className="h2 mt-5">
            It sounds like you. It never forgets to call.
          </h2>
          <p className="lead mt-5">
            Pick a scenario and press play. Follow the conversation as the agent qualifies the lead and books the next step.
          </p>
        </Reveal>
        )}

        <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", !bare && "mt-10")}>
          <div role="tablist" aria-label="Scenario" className="flex flex-wrap gap-2">
            {scenarios.map((s) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={scenario === s.id}
                onClick={() => setScenario(s.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors",
                  scenario === s.id ? "border-white bg-white text-ink" : "border-line-dark text-muted-dark hover:border-muted-dark-2 hover:text-white",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-1.5 sm:items-end">
          <div role="tablist" aria-label="Language" className="flex max-w-full self-start overflow-x-auto rounded-full border border-line-dark bg-ink-2 p-1 [scrollbar-width:none] sm:self-auto [&::-webkit-scrollbar]:hidden">
            {languages.map((l) => (
              <button
                key={l.id}
                role="tab"
                aria-selected={lang === l.id}
                onClick={() => setLang(l.id)}
                className={cn(
                  "flex-none rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors sm:px-3.5",
                  lang === l.id ? "bg-signal text-ink" : "text-muted-dark-2 hover:text-white",
                )}
              >
                {l.label}
              </button>
            ))}
          </div>
          <p className="text-[12px] text-muted-dark-2">Telugu, Hindi &amp; English included · Tamil, Kannada &amp; more as add-ons</p>
        </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          {/* Call card */}
          <div className="card relative flex flex-col overflow-hidden p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
              <span className="flex items-center gap-2 whitespace-nowrap text-[13px] font-semibold text-white">
                <PhoneCall className="size-4 flex-none text-signal" aria-hidden /> Outbound call · AI agent
              </span>
              <span className="illustrative whitespace-nowrap">
                {hasAudio ? "Sample AI voice" : useTts ? "Your device's voice" : deviceVoice === "no" ? "Transcript only" : "Sample AI voice"}
              </span>
            </div>

            <div className="my-10 flex h-28 items-center justify-center gap-[3px]" aria-hidden>
              {Array.from({ length: BARS }).map((_, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    barsRef.current[i] = el;
                  }}
                  className={cn("h-full w-[4px] origin-center rounded-full transition-colors", speaker === "lead" ? "bg-muted-dark-2" : "bg-signal")}
                  style={{ transform: "scaleY(0.12)" }}
                />
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? "Pause demo call" : ended ? "Replay demo call" : "Play demo call"}
                className="grid size-16 flex-none place-items-center rounded-full bg-signal text-ink transition-transform hover:scale-105 active:scale-95"
              >
                {playing ? <Pause className="size-6" aria-hidden /> : ended ? <RotateCcw className="size-6" aria-hidden /> : <Play className="ml-1 size-6" aria-hidden />}
              </button>
              <div className="flex-1">
                <input
                  type="range"
                  min={0}
                  max={duration}
                  step={0.1}
                  value={time}
                  onChange={(e) => seek(Number(e.target.value))}
                  aria-label="Call position"
                  className="w-full accent-[#FF4F1F]"
                />
                <div className="mt-1 flex justify-between font-mono text-[12px] text-muted-dark-2">
                  <span>{fmt(time)}</span>
                  <span>{fmt(duration)}</span>
                </div>
              </div>
            </div>

            <p className="mt-6 border-t border-line-dark pt-5 text-[14px] text-muted-dark-2">
              {!hasAudio && deviceVoice === "no" && (
                <span className="mb-2 block text-white">No {langInfo.label} voice on this device — follow the transcript.</span>
              )}
              Sample voices are synthetic demo voices. In production, the agent speaks in your own cloned voice — only with your consent.
            </p>
          </div>

          {/* Transcript + outcome */}
          <div className="card flex min-h-[420px] flex-col p-6 md:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
              <h3 className="whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.16em] text-muted-dark-2">Live transcript</h3>
              <span className="illustrative whitespace-nowrap">Sample script</span>
            </div>
            <ol ref={listRef} data-lenis-prevent className="relative max-h-[300px] flex-1 space-y-3 overflow-y-auto pr-2" aria-live="polite">
              {lines.map((l, i) => {
                const state = i === activeIdx ? "active" : i < activeIdx ? "past" : "future";
                return (
                  <li key={i} data-line={i}>
                    <button
                      type="button"
                      onClick={() => seek(l.t)}
                      className={cn(
                        "flex w-full gap-3 rounded-xl px-3 py-2 text-left text-[15px] leading-relaxed transition-all duration-300",
                        state === "active" && "bg-signal-soft text-white",
                        state === "past" && "text-muted-dark",
                        state === "future" && "text-muted-dark-2",
                      )}
                    >
                      <span className={cn("w-12 flex-none pt-0.5 font-mono text-[12px]", l.who === "agent" ? "text-signal" : "text-muted-dark-2")}>
                        {l.who === "agent" ? "AI" : "Lead"}
                      </span>
                      <span>{l.text}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <AnimatePresence>
              {ended && (
                <m.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="mt-5 rounded-2xl border border-signal/40 bg-signal-soft p-4"
                >
                  <p className="flex items-center gap-2 font-bold text-white">
                    <CheckCircle2 className="size-5 text-signal" aria-hidden /> Outcome: {outcome.status}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {outcome.tags.map((t) => (
                      <span key={t} className="rounded-full bg-ink-3 px-3 py-1 text-[13px] font-semibold text-white">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-[14px] text-muted-dark">
                    <Diamond size={6} /> Next: {outcome.next}
                  </p>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
