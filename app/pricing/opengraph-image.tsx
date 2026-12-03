import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global — Simple plans built around your lead volume.";

export default function Image() {
  return renderOg({ eyebrow: "Pricing", title: "Simple plans built around your lead volume." });
}
