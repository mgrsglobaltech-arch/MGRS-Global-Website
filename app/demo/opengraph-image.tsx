import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global — See it call your leads.";

export default function Image() {
  return renderOg({ eyebrow: "Book a demo", title: "See it call your leads." });
}
