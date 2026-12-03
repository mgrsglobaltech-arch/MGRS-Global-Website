"use client";

import { useState } from "react";
import { MapPin, ExternalLink } from "lucide-react";
import { site } from "@/content/site";

/** Click-to-load Google Map — keeps third-party cookies and weight off the page until asked. */
export function MapEmbed({ className = "" }: { className?: string }) {
  const [load, setLoad] = useState(false);
  const q = encodeURIComponent(site.address.mapQuery);
  return (
    <div className={`relative overflow-hidden rounded-[20px] border border-line-dark bg-ink-2 ${className}`}>
      {load ? (
        <iframe
          title={`Map: ${site.address.line1}, ${site.address.short}`}
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          className="absolute inset-0 size-full grayscale invert-[0.92] hue-rotate-180"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="bg-grid absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <span className="grid size-14 rotate-45 place-items-center rounded-md bg-signal shadow-[0_0_60px_rgb(255_79_31/0.5)]">
            <MapPin className="size-6 -rotate-45 text-ink" aria-hidden />
          </span>
          <p className="mt-2 font-semibold text-white">{site.address.line1}</p>
          <p className="-mt-3 text-[15px] text-muted-dark-2">{site.address.line2}</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => setLoad(true)} className="rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-ink">
              Load map
            </button>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${q}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line-dark px-4 py-2 text-[14px] font-semibold text-white"
            >
              Open in Google Maps <ExternalLink className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
