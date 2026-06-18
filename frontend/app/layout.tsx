import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Medical Safar | AI NEET Counseling Predictor",
  description:
    "The premier AI-powered companion for medical career journeys in India. Predict your NEET rank, explore college cutoffs, and plan your counseling strategy with confidence.",
  icons: {
    icon: "/assets/medicalsafar-favicon.svg",
    shortcut: "/assets/medicalsafar-favicon.svg",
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
      </body>
    </html>
  );
}
