import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";
import ThemeProviderWrapper from "@/components/ThemeProviderWrapper";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.medicalsafar.com"),

  title: {
    default: "Medical Safar | AI NEET Counselor & Predictor",
    template: "%s | Medical Safar",
  },

  description:
    "India's most accurate AI-powered NEET rank predictor and counseling platform. Predict your All-India rank, explore 700+ college cutoffs, and plan your MCC counseling strategy with confidence.",

  icons: {
    icon: "/assets/medicalsafar-favicon.svg",
    shortcut: "/assets/medicalsafar-favicon.svg",
  },

  openGraph: {
    type: "website",
    siteName: "Medical Safar",
    locale: "en_IN",
    url: "https://www.medicalsafar.com",
    title: "Medical Safar | AI NEET Counselor & Predictor",
    description:
      "India's most accurate AI-powered NEET rank predictor and counseling platform. Explore 700+ college cutoffs and plan your MCC counseling strategy.",
    images: [
      {
        url: "/assets/medicalsafar-favicon.svg",
        width: 1200,
        height: 630,
        alt: "Medical Safar — AI NEET Counselor",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Medical Safar | AI NEET Counselor & Predictor",
    description:
      "Predict your NEET rank and get AI-powered college counseling guidance. Free for NEET 2026 aspirants.",
    images: ["/assets/medicalsafar-favicon.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        {/*
          Scroll-restoration control — runs synchronously before React hydrates.
          Sets history.scrollRestoration = "manual" so the browser does not
          attempt to auto-restore a stale cached position, then resets to (0,0).
          This eliminates the few-pixel drift seen on landing page reloads.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if("scrollRestoration"in history){history.scrollRestoration="manual";}window.scrollTo(0,0);}catch(e){}})();`,
          }}
        />
        {/*
          ThemeProviderWrapper handles:
          - FOUC prevention (injects its own blocking script)
          - localStorage persistence via storageKey="ms-theme"
          - next-themes attribute="class" sets/removes "dark" on <html>
        */}
        <ThemeProviderWrapper>
          <SessionProviderWrapper>
            {children}
            <FloatingWhatsApp />
          </SessionProviderWrapper>
        </ThemeProviderWrapper>
        <SpeedInsights />
      </body>
    </html>
  );
}
