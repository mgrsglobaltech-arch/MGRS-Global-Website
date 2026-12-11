import { IntroSplash } from "@/components/home/IntroSplash";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DiamondCursor, SmoothScroll, WhatsAppFab } from "@/components/layout/GlobalChrome";
import { LazyChrome } from "@/components/layout/LazyChrome";
import { site } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessLd, websiteLd, organizationLd } from "@/lib/seo";

// Variable fonts: one file each instead of one per weight.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

// Mono is only used for numbers/transcripts below the fold — don't compete with the main font.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION, ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}) } }
    : process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { verification: { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } }
      : {}),
  title: {
    default: "MGRS Global — AI Voice Agent & Lead Automation, Hyderabad",
    template: "%s | MGRS Global",
  },
  description:
    "AI voice agent that calls every Facebook & Instagram lead in seconds, qualifies them in Telugu, Hindi or English and follows up on WhatsApp. Hyderabad, India.",
  applicationName: "MGRS Global",
  keywords: [
    "MGRS Global",
    "AI voice agent",
    "AI calling agent India",
    "AI lead automation",
    "Meta lead ads automation",
    "Facebook lead follow up",
    "WhatsApp automation",
    "AI voice agent Telugu",
    "AI voice agent Hindi",
    "lead qualification",
    "software development company Hyderabad",
    "IT staffing Hyderabad",
    "Meta ads agency Hyderabad",
  ],
  authors: [{ name: "Singam Anil", url: "https://www.mgrsglobal.com/about" }],
  creator: "MGRS Global",
  publisher: "MGRS Global",
  category: "technology",
  formatDetection: { telephone: true, email: true, address: true },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "MGRS Global", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0B0A09",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <IntroSplash />
        <JsonLd data={[organizationLd, localBusinessLd, websiteLd]} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-signal focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        <MotionProvider>
          <div aria-hidden className="scroll-progress" />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <WhatsAppFab />
          <SmoothScroll />
          <DiamondCursor />
          <LazyChrome />
        </MotionProvider>
      </body>
    </html>
  );
}
