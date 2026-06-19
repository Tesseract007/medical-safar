import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";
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

// Inline script that runs synchronously before first paint to set the dark
// class on <html> — eliminates flash of unstyled / wrong-theme content.
const themeInitScript = `
(function(){
  try {
    var s = localStorage.getItem('ms-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (s === 'dark' || (!s && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Theme initialisation — must be first in <head> to avoid FOUC */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950">
        <SessionProviderWrapper>
          {children}
          <FloatingWhatsApp />
        </SessionProviderWrapper>
        <SpeedInsights />
      </body>
    </html>
  );
}
