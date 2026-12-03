import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { DiamondCursor, ScrollProgress, SmoothScroll, WhatsAppFab } from "@/components/layout/GlobalChrome";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ConsentBanner } from "@/components/layout/ConsentBanner";
import { site } from "@/content/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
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
    <html lang="en" className={`${jakarta.variable} ${mono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-signal focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        <TooltipProvider delayDuration={150}>
          <ScrollProgress />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <WhatsAppFab />
          <CommandPalette />
          <SmoothScroll />
          <DiamondCursor />
          <ConsentBanner />
        </TooltipProvider>
      </body>
    </html>
  );
}
