import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global";

export default function Image() {
  return renderOg({ eyebrow: "Guides", title: "Get more from every lead." });
}
