import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global — Leads, software and talent — one partner.";

export default function Image() {
  return renderOg({ eyebrow: "Services", title: "Leads, software and talent — one partner." });
}
