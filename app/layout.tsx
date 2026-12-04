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
import { localBusinessLd, organizationLd } from "@/lib/seo";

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
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
  title: {
    default: "MGRS Global — AI Lead Automation, Software Development & IT Staffing | Hyderabad",
    template: "%s | MGRS Global",
  },
  description: site.supporting,
  applicationName: "MGRS Global",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "MGRS Global", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <IntroSplash />
        <JsonLd data={[organizationLd, localBusinessLd]} />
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
