import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

async function font(weight: 600 | 800) {
  try {
    // Without a browser UA Google Fonts serves TTF, which Satori can read.
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@${weight}`)).text();
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** Branded OG image: Ink background, logo, page headline, orange diamond (CLAUDE.md §9). */
export async function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  const [bold, semi] = await Promise.all([font(800), font(600)]);
  const fonts = [
    ...(bold ? [{ name: "Jakarta", data: bold, weight: 800 as const, style: "normal" as const }] : []),
    ...(semi ? [{ name: "Jakarta", data: semi, weight: 600 as const, style: "normal" as const }] : []),
  ];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B0A09",
          padding: 72,
          fontFamily: "Jakarta",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -160,
            width: 620,
            height: 620,
            borderRadius: 9999,
            background: "radial-gradient(closest-side, rgba(255,79,31,0.45), rgba(255,79,31,0))",
            display: "flex",
          }}
        />
        <div style={{ position: "absolute", right: 120, top: 150, width: 210, height: 210, background: "#FF4F1F", transform: "rotate(45deg)", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <span style={{ fontSize: 56, fontWeight: 800, color: "#fff", letterSpacing: "-0.05em", lineHeight: 0.82 }}>mgrs</span>
          <span style={{ width: 11, height: 11, background: "#FF4F1F", transform: "rotate(45deg)", marginLeft: 6, marginBottom: 2 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
          <span style={{ fontSize: 22, fontWeight: 600, color: "#A39E94", letterSpacing: "0.2em", textTransform: "uppercase" }}>{eyebrow}</span>
          <span style={{ marginTop: 18, fontSize: 68, fontWeight: 800, color: "#fff", letterSpacing: "-0.04em", lineHeight: 1.02 }}>{title}</span>
        </div>
        <span style={{ fontSize: 22, fontWeight: 600, color: "#D6D6D2" }}>www.mgrsglobal.com · Kondapur, Hyderabad</span>
      </div>
    ),
    { ...ogSize, fonts: fonts.length ? fonts : undefined },
  );
}
