"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { EASE } from "@/lib/utils";

type Consent = { analytics: boolean; ads: boolean };
const KEY = "mgrs-consent-v1";
const OPEN = "mgrs:consent-open";

function read(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}
function write(c: Consent) {
  try {
    localStorage.setItem(KEY, JSON.stringify(c));
  } catch {
    /* storage blocked — choice applies to this page view only */
  }
}

export function CookieSettingsButton() {
  return (
    <Button type="button" variant="outline" onClick={() => window.dispatchEvent(new Event(OPEN))}>
      Cookie settings
    </Button>
  );
}

const GA = process.env.NEXT_PUBLIC_GA_ID;
const PLAUSIBLE = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const anyTracking = !!(GA || PLAUSIBLE || PIXEL);

/** Consent banner + consent-gated analytics (GA4 / Plausible / Meta Pixel, env-driven). */
export function ConsentBanner() {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [draft, setDraft] = useState<Consent>({ analytics: true, ads: true });

  useEffect(() => {
    const c = read();
    setConsent(c);
    if (!c && anyTracking) setOpen(true);
    const reopen = () => {
      setDraft(read() ?? { analytics: true, ads: true });
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener(OPEN, reopen);
    return () => window.removeEventListener(OPEN, reopen);
  }, []);

  const save = (c: Consent) => {
    write(c);
    setConsent(c);
    setOpen(false);
  };

  return (
    <>
      {consent?.analytics && GA && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {consent?.analytics && PLAUSIBLE && <Script defer data-domain={PLAUSIBLE} src="https://plausible.io/js/script.js" strategy="afterInteractive" />}
      {consent?.ads && PIXEL && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}
        </Script>
      )}

      <AnimatePresence>
        {open && (
          <m.div
            role="dialog"
            aria-label="Cookie preferences"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="glass fixed inset-x-3 bottom-3 z-[75] mx-auto max-w-xl rounded-2xl p-5 shadow-2xl md:bottom-6 md:left-6 md:right-auto md:mx-0"
          >
            <p className="font-bold text-white">Cookies</p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-muted-dark">
              We use optional cookies to measure our site and ads. Essential cookies are always on.{" "}
              <Link href="/cookie-policy" className="text-white underline underline-offset-2">
                Cookie policy
              </Link>
            </p>
            {custom && (
              <div className="mt-4 space-y-3 rounded-xl border border-line-dark bg-ink p-4">
                {(
                  [
                    ["analytics", "Analytics", "Understand which pages help visitors"],
                    ["ads", "Advertising", "Meta Pixel to measure our ads"],
                  ] as const
                ).map(([k, label, hint]) => (
                  <label key={k} className="flex items-center justify-between gap-4">
                    <span>
                      <span className="block text-[14px] font-semibold text-white">{label}</span>
                      <span className="block text-[13px] text-muted-dark-2">{hint}</span>
                    </span>
                    <Switch checked={draft[k]} onCheckedChange={(v) => setDraft((d) => ({ ...d, [k]: v }))} aria-label={label} />
                  </label>
                ))}
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {custom ? (
                <Button size="sm" onClick={() => save(draft)}>Save choices</Button>
              ) : (
                <>
                  <Button size="sm" onClick={() => save({ analytics: true, ads: true })}>Accept all</Button>
                  <Button size="sm" variant="outline" onClick={() => save({ analytics: false, ads: false })}>Reject optional</Button>
                  <Button size="sm" variant="ghost" onClick={() => setCustom(true)}>Customise</Button>
                </>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
