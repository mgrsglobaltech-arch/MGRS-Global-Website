import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "MGRS Global — Built in Hyderabad to turn ad spend into customers.";

export default function Image() {
  return renderOg({ eyebrow: "About", title: "Built in Hyderabad to turn ad spend into customers." });
}
