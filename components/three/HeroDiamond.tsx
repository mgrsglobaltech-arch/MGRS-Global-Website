"use client";

import dynamic from "next/dynamic";
import { useEffect, useId, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";

const DiamondScene = dynamic(() => import("./DiamondScene"), { ssr: false, loading: () => <StaticDiamond /> });

/** Static SVG fallback — reduced motion, low-power devices, no WebGL, and while 3D loads. */
export function StaticDiamond() {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 200 250" className="size-full" aria-hidden>
      <defs>
        <linearGradient id={`dg-a-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.02" />
        </linearGradient>
        <radialGradient id={`dg-core-${uid}`}>
          <stop offset="0" stopColor="#FF4F1F" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FF4F1F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="125" r="70" fill={`url(#dg-core-${uid})`} />
      <polygon points="100,10 185,125 100,240 15,125" fill={`url(#dg-a-${uid})`} stroke="#ffffff" strokeOpacity="0.25" />
      <polygon points="100,10 185,125 100,125" fill="#ffffff" fillOpacity="0.06" />
      <polygon points="100,125 100,240 15,125" fill="#000000" fillOpacity="0.25" />
      <line x1="15" y1="125" x2="185" y2="125" stroke="#ffffff" strokeOpacity="0.2" />
      <line x1="100" y1="10" x2="100" y2="240" stroke="#ffffff" strokeOpacity="0.12" />
      <rect x="88" y="113" width="24" height="24" fill="#FF4F1F" transform="rotate(45 100 125)" />
    </svg>
  );
}

function canUse3D() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if ((navigator.hardwareConcurrency ?? 8) < 4) return false;
  if (window.innerWidth < 768) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Loads the 3D scene only after idle, on capable desktop devices. */
export function HeroDiamond() {
  const reduced = useReducedMotion();
  const [use3D, setUse3D] = useState(false);

  useEffect(() => {
    if (reduced) {
      setUse3D(false);
      return;
    }
    const go = () => setUse3D(canUse3D());
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(go, { timeout: 2500 });
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
    }
    const t = setTimeout(go, 1200);
    return () => clearTimeout(t);
  }, [reduced]);

  return use3D ? <DiamondScene /> : <StaticDiamond />;
}
