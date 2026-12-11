import type { NextConfig } from "next";

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net https://plausible.io https://challenges.cloudflare.com https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.facebook.com https://connect.facebook.net https://plausible.io https://challenges.cloudflare.com https://vitals.vercel-insights.com",
  "frame-src 'self' https://cal.com https://*.cal.com https://www.google.com https://challenges.cloudflare.com https://wa.me",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // CV uploads are up to 5 MB (plus form fields).
    serverActions: { bodySizeLimit: "6mb" },
    optimizePackageImports: ["lucide-react", "motion", "recharts"],
  },
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Personal invitation pages: keep link previews working but out of search results.
      { source: "/housewarming:rest(.*)", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // Vercel preview hostnames must not compete with www.mgrsglobal.com in search.
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    // Canonical host is www.mgrsglobal.com (also set the apex → www redirect in Vercel domains).
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "mgrsglobal.com" }],
        destination: "https://www.mgrsglobal.com/:path*",
        permanent: true,
      },
      // Friendly share link for the house warming invitation (public/housewarming.html).
      {
        source: "/krish-kalpana-housewarming",
        destination: "/housewarming.html",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
