import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global";

export default function Image() {
  return renderOg({ eyebrow: "Industries", title: "Made for businesses that run lead ads." });
}
