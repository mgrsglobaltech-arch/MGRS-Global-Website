import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global — Build what's next with us.";

export default function Image() {
  return renderOg({ eyebrow: "Careers", title: "Build what's next with us." });
}
