"use client";

import { useEffect, useRef } from "react";

/** Hyderabad (home) and sample destinations the arcs fly to. Not client locations — just "everywhere". */
const HOME = { lat: 17.385, lon: 78.4867 };
const DESTS = [
  { lat: 28.61, lon: 77.21 }, // Delhi
  { lat: 19.08, lon: 72.88 }, // Mumbai
  { lat: 12.97, lon: 77.59 }, // Bengaluru
  { lat: 25.2, lon: 55.27 }, // Dubai
  { lat: 1.35, lon: 103.82 }, // Singapore
  { lat: 51.51, lon: -0.13 }, // London
  { lat: -33.87, lon: 151.21 }, // Sydney
  { lat: -1.29, lon: 36.82 }, // Nairobi
  { lat: 35.68, lon: 139.69 }, // Tokyo
  { lat: 52.52, lon: 13.4 }, // Berlin
  { lat: 22.32, lon: 114.17 }, // Hong Kong
];

const RAD = Math.PI / 180;
const TILT = 14 * RAD; // view from ~14°N so India sits near the middle
const ARC_MS = 1800;
const HOLD_MS = 1400;
const FADE_MS = 700;
const STAGGER_MS = 650;

type V3 = [number, number, number];

const toVec = (lat: number, lon: number): V3 => {
  const p = lat * RAD;
  const l = lon * RAD;
  return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)];
};

/** Rotate a unit vector into view space for centre longitude `lc`; returns [x, y, depth]. */
const view = ([x, y, z]: V3, lc: number): V3 => {
  // rotate around Z by -lc
  const c = Math.cos(-lc);
  const s = Math.sin(-lc);
  const x1 = x * c - y * s;
  const y1 = x * s + y * c;
  // tilt around Y by TILT (camera above equator)
  const ct = Math.cos(TILT);
  const st = Math.sin(TILT);
  const depth = x1 * ct + z * st;
  const up = -x1 * st + z * ct;
  return [y1, up, depth];
};

const slerp = (a: V3, b: V3, t: number): V3 => {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const om = Math.acos(dot);
  if (om < 1e-6) return a;
  const so = Math.sin(om);
  const k1 = Math.sin((1 - t) * om) / so;
  const k2 = Math.sin(t * om) / so;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
};

/** Dotted world-map globe centred on India, with arcs flying out from Hyderabad. Canvas, paused off-screen. */
export function DotGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: V3[] = [];
    let raf = 0;
    let visible = false;
    let size = 0;
    let dpr = 1;
    const start = performance.now();
    const home = toVec(HOME.lat, HOME.lon);
    const dests = DESTS.map((d) => toVec(d.lat, d.lon));
    const font = getComputedStyle(document.body).fontFamily;

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      size = canvas.clientWidth;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
    };

    const draw = (now: number) => {
      const t = reduced ? 0 : now - start;
      const W = size;
      const R = W * 0.44;
      const cx = W / 2;
      const cy = W / 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, W);

      // Gentle back-and-forth turn, always keeping Hyderabad in view.
      const lc = (HOME.lon + 8 + Math.sin(t / 9000) * 38) * RAD;
      const P = (v: V3): [number, number, number] => {
        const [x, y, d] = view(v, lc);
        return [cx + x * R, cy - y * R, d];
      };

      // Atmosphere
      const atmo = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.22);
      atmo.addColorStop(0, "rgba(201,169,110,0.26)");
      atmo.addColorStop(0.35, "rgba(201,169,110,0.08)");
      atmo.addColorStop(1, "rgba(201,169,110,0)");
      ctx.fillStyle = atmo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.22, 0, Math.PI * 2);
      ctx.fill();

      // Ocean sphere with a lit upper-left
      const sea = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      sea.addColorStop(0, "#201d19");
      sea.addColorStop(1, "#0c0b09");
      ctx.fillStyle = sea;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Land dots — size and brightness by depth
      const r0 = Math.max(0.75, W / 640);
      ctx.fillStyle = "#E9DFCC";
      for (const v of dots) {
        const [x, y, d] = P(v);
        if (d <= 0.02) continue;
        ctx.globalAlpha = 0.14 + d * 0.7;
        const r = r0 * (0.55 + d * 0.55);
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;

      // Rim light
      ctx.strokeStyle = "rgba(201,169,110,0.5)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Arcs from Hyderabad
      const cycle = DESTS.length * STAGGER_MS + ARC_MS + HOLD_MS + FADE_MS;
      dests.forEach((dest, i) => {
        let local = reduced ? ARC_MS + 1 : (t - i * STAGGER_MS) % cycle;
        if (local < 0) local += cycle;
        const grow = Math.min(1, local / ARC_MS);
        const fade = reduced ? 1 : local < ARC_MS + HOLD_MS ? 1 : Math.max(0, 1 - (local - ARC_MS - HOLD_MS) / FADE_MS);
        if (fade <= 0 || (!reduced && local > ARC_MS + HOLD_MS + FADE_MS)) return;
        const dot = home[0] * dest[0] + home[1] * dest[1] + home[2] * dest[2];
        const lift = 0.05 + 0.3 * (Math.acos(Math.min(1, dot)) / Math.PI);
        const N = 48;
        const steps = Math.max(2, Math.ceil(N * grow));
        let px = 0;
        let py = 0;
        ctx.lineWidth = Math.max(1.6, W / 380);
        ctx.lineCap = "round";
        ctx.shadowColor = "rgba(201,169,110,0.7)";
        ctx.shadowBlur = 6;
        let prev: [number, number, boolean] | null = null;
        for (let k = 0; k <= steps; k++) {
          const ff = Math.min(k / N, grow);
          const base = slerp(home, dest, ff);
          const h = 1 + lift * Math.sin(Math.PI * ff);
          const [x, y, d] = P([base[0] * h, base[1] * h, base[2] * h]);
          const off = Math.hypot(x - cx, y - cy) > R;
          const vis = d > 0 || off;
          if (prev && vis && prev[2]) {
            ctx.strokeStyle = `rgba(214,180,120,${0.9 * fade})`;
            ctx.beginPath();
            ctx.moveTo(prev[0], prev[1]);
            ctx.lineTo(x, y);
            ctx.stroke();
          }
          prev = [x, y, vis];
          px = x;
          py = y;
          if (ff >= grow) break;
        }
        ctx.shadowBlur = 0;
        // travelling head / arrival ring
        if (prev && prev[2]) {
          ctx.fillStyle = `rgba(245,230,200,${fade})`;
          ctx.beginPath();
          ctx.arc(px, py, grow < 1 ? 2.6 : 2, 0, Math.PI * 2);
          ctx.fill();
          if (grow >= 1) {
            const ring = Math.min(1, (local - ARC_MS) / 900);
            ctx.strokeStyle = `rgba(201,169,110,${(1 - ring) * fade})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(px, py, 3 + ring * 10, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      });

      // Hyderabad marker + label
      const [hx, hy] = P(home);
      const pulse = reduced ? 0.5 : (t % 2000) / 2000;
      ctx.strokeStyle = `rgba(255,79,31,${1 - pulse})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(hx, hy, 5 + pulse * 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#FF4F1F";
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(Math.PI / 4);
      ctx.shadowColor = "rgba(255,79,31,0.9)";
      ctx.shadowBlur = 14;
      ctx.fillRect(-5, -5, 10, 10);
      ctx.restore();

      const fs = Math.max(11, Math.round(W / 46));
      ctx.font = `700 ${fs}px ${font}`;
      const label = "Hyderabad";
      const tw = ctx.measureText(label).width;
      const lx = hx + 14;
      const ly = hy - 16;
      ctx.fillStyle = "rgba(11,10,9,0.78)";
      ctx.beginPath();
      ctx.roundRect(lx - 8, ly - fs, tw + 16, fs + 10, 8);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.fillText(label, lx, ly + 1);
    };

    const loop = (now: number) => {
      draw(now);
      if (visible && !reduced) raf = requestAnimationFrame(loop);
    };

    let requested = false;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible && !requested) {
          // Load the land dots only when the globe is about to scroll into view, in idle time.
          requested = true;
          const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
          if (idle) idle(load);
          else setTimeout(load, 1);
        }
        if (visible && dots.length) raf = requestAnimationFrame(loop);
      },
      { rootMargin: "300px 0px" },
    );

    const ro = new ResizeObserver(() => {
      resize();
      if (dots.length) draw(performance.now());
    });

    let cancelled = false;
    const load = () => import("@/content/land-dots.json").then((mod) => {
      if (cancelled) return;
      const flat = (mod.default ?? mod) as unknown as number[];
      const pts: V3[] = [];
      for (let i = 0; i < flat.length; i += 2) pts.push(toVec(flat[i] / 10, flat[i + 1] / 10));
      dots = pts;
      resize();
      draw(performance.now());
      if (visible && !reduced) raf = requestAnimationFrame(loop);
    });
    ro.observe(canvas);
    io.observe(canvas);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden />;
}
