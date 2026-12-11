import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Monogram m◆ — white on Ink rounded square. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0B0A09", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <span style={{ fontSize: 110, fontWeight: 800, color: "#fff", letterSpacing: "-0.05em", lineHeight: 0.82 }}>m</span>
          <span style={{ width: 20, height: 20, background: "#FF4F1F", transform: "rotate(45deg)", marginLeft: 8, marginBottom: 4 }} />
        </div>
      </div>
    ),
    size,
  );
}
