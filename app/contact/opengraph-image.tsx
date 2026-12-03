import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global — Let's talk.";

export default function Image() {
  return renderOg({ eyebrow: "Contact", title: "Let's talk." });
}
