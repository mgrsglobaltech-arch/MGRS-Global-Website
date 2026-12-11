import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MGRS Global",
    short_name: "MGRS",
    description: "AI lead automation, software development and IT staffing.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0A09",
    theme_color: "#0B0A09",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/brand/logo-512.png", type: "image/png", sizes: "512x512", purpose: "any" },
    ],
  };
}
