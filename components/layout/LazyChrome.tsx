"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { PALETTE_EVENT } from "./palette-events";

const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });
const ConsentBanner = dynamic(() => import("./ConsentBanner").then((m) => m.ConsentBanner), { ssr: false });

const tracking = !!(process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || process.env.NEXT_PUBLIC_META_PIXEL_ID);
const CONSENT_OPEN = "mgrs:consent-open";

/**
 * Loads non-critical global UI on demand so it stays out of the first-load bundle:
 * the command palette on first ⌘K / search click, the consent banner only when analytics is configured
 * (or when someone opens cookie settings).
 */
export function LazyChrome() {
  const [palette, setPalette] = useState(false);
  const [consent, setConsent] = useState(tracking);

  useEffect(() => {
    if (palette) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette(true);
      }
    };
    const onOpen = () => setPalette(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_EVENT, onOpen);
    };
  }, [palette]);

  useEffect(() => {
    if (consent) return;
    const onOpen = () => {
      setConsent(true);
      // Re-dispatch once the banner has mounted and is listening.
      setTimeout(() => window.dispatchEvent(new Event(CONSENT_OPEN)), 300);
    };
    window.addEventListener(CONSENT_OPEN, onOpen, { once: true });
    return () => window.removeEventListener(CONSENT_OPEN, onOpen);
  }, [consent]);

  return (
    <>
      {palette && <CommandPalette initialOpen />}
      {consent && <ConsentBanner />}
    </>
  );
}
