import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MGRS Global",
    short_name: "MGRS",
    description: "AI lead automation, software development and IT staffing.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0B",
    theme_color: "#0A0A0B",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/brand/logo-512.png", type: "image/png", sizes: "512x512", purpose: "any" },
    ],
  };
}
