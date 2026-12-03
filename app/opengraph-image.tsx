import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global — Every lead called, qualified and followed up — automatically.";

export default function Image() {
  return renderOg({ eyebrow: "AI lead automation · Software · IT talent", title: "Every lead called, qualified and followed up — automatically." });
}
