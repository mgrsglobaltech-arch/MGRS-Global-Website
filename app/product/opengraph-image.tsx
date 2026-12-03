import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global — Your AI agent calls every lead, in your voice.";

export default function Image() {
  return renderOg({ eyebrow: "AI Lead Automation", title: "Your AI agent calls every lead, in your voice." });
}
