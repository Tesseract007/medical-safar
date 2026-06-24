import type { Metadata } from "next";
import Link from "next/link";
import {
  Brain,
  TableProperties,
  Compass,
  ClipboardList,
  TrendingUp,
  ShieldCheck,
  ChevronDown,
  Zap,
  Lock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import HeroSection from "@/components/landing/HeroSection";
import PremiumThemeToggle from "@/components/landing/PremiumThemeToggle";

// ---------------------------------------------------------------------------
// SEO Metadata
// ---------------------------------------------------------------------------

export const metadata: Metadata = {
  title: "Accurate NEET Rank Predictor & College Counseling Tool",
  description:
    "Use Medical Safar's AI-powered NEET rank predictor to instantly estimate your All-India rank. Explore real cutoff data for 700+ medical colleges and build your MCC choice list — free for NEET 2026 aspirants.",
  openGraph: {
    title: "Accurate NEET Rank Predictor & College Counseling Tool",
    description:
      "Instantly predict your NEET rank and explore 700+ medical college cutoffs. AI-powered counseling guidance for NEET 2026.",
    url: "https://www.medicalsafar.com",
  },
};

// ---------------------------------------------------------------------------
// JSON-LD structured data
// ---------------------------------------------------------------------------

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.medicalsafar.com/#app",
      "name": "Medical Safar NEET Rank Predictor",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "url": "https://www.medicalsafar.com",
      "description":
        "India's most accurate AI-powered NEET rank predictor and college counseling tool. Predict your All-India rank, explore 700+ medical college cutoffs, and plan your MCC counseling strategy — free for NEET 2026 aspirants.",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "provider": { "@type": "Organization", "name": "Medical Safar", "url": "https://www.medicalsafar.com" },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.medicalsafar.com/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How accurate is the NEET Rank Predictor for 2026?",
          "acceptedAnswer": { "@type": "Answer", "text": "Our predictor uses machine learning models trained on four consecutive years of real NEET examination data (2022–2025), including All-India rank distributions, score-to-rank conversion patterns, and year-on-year difficulty normalization. We display a confidence indicator (High / Medium / Low) with each prediction so you can assess reliability for your specific score range." },
        },
        {
          "@type": "Question",
          "name": "What is the difference between All India Quota (AIQ) and State Quota?",
          "acceptedAnswer": { "@type": "Answer", "text": "All India Quota (AIQ) comprises 15% of MBBS/BDS seats in government medical colleges across India, plus 100% of seats in central institutions like AIIMS and JIPMER. State Quota covers the remaining 85% of government college seats and is filled by each state's own counseling authority." },
        },
        {
          "@type": "Question",
          "name": "Can this tool predict my chances for government medical colleges?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. Medical Safar pulls verified closing rank data from official MCC and state counseling rounds to calculate your probability of admission at each government college. We classify colleges as Dream, Target, and Safe based on your predicted rank vs their historical cutoff." },
        },
        {
          "@type": "Question",
          "name": "Do you provide personalized counseling assistance?",
          "acceptedAnswer": { "@type": "Answer", "text": "White Coat subscribers get access to our AI Counseling Assistant — a RAG-powered chatbot trained on official MCC counseling rules and historical round data. Expert counselors are also available directly on WhatsApp for one-on-one guidance." },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------

const features = [
  {
    icon: Brain,
    title: "AI Rank Prediction",
    description: "Enter your NEET score and get your predicted All-India Rank powered by our ML model trained on real NTA exam data from 2022–2025.",
    color: "emerald",
  },
  {
    icon: TableProperties,
    title: "College Predictor",
    description: "Filter 700+ medical colleges by category, quota, and state. See closing ranks, fees, and your personalised Dream / Target / Safe chances.",
    color: "cyan",
  },
  {
    icon: Compass,
    title: "Counseling Assistant",
    description: "Round-wise seat predictions for AIQ and state quotas — drag, reorder, and export your choice list for MCC counseling portals.",
    color: "violet",
  },
];

const howItWorks = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Enter Your Expected NEET Score",
    body: "Type your anticipated score out of 720, or switch to Advanced Mode to enter exact Biology, Chemistry, and Physics marks for pinpoint tie-breaker precision.",
  },
  {
    step: "02",
    icon: TrendingUp,
    title: "ML Model Computes Your AIR",
    body: "Our RandomForest model — trained on 9,180 NTA-anchored data points with index-based rank compression — calculates your All-India Rank along with a realistic variance band.",
  },
  {
    step: "03",
    icon: Compass,
    title: "Explore Your College Landscape",
    body: "See matched MBBS, BDS, and BAMS colleges under AIQ and State Quota with historical closing ranks, annual fees, and your admission probability for each — personalised to your category.",
  },
];

const trustPoints = [
  {
    icon: TrendingUp,
    title: "Data-Driven Accuracy",
    body: "Built on verified MCC, JOSAA, and state authority cutoff data spanning four NEET cycles. Ghost density eliminated via index-based rank compression — no inflated predictions for impossible scores.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent & Unbiased",
    body: "Real historical closing ranks — not estimates from colleges. Dream / Target / Safe ratings are calculated purely from your rank vs. the cutoff, with zero sponsored placements.",
  },
  {
    icon: Lock,
    title: "Personalised to You",
    body: "Factors in your reservation category, home state, preferred branch, and target quota to surface the colleges most relevant to your profile — not a generic list sorted by rank.",
  },
];

const faqs = [
  {
    q: "How accurate is the NEET Rank Predictor for 2026?",
    a: "Our predictor uses machine learning models trained on four consecutive years of real NEET examination data (2022–2025), including All-India rank distributions, score-to-rank conversion patterns, and year-on-year difficulty normalization. While no tool can guarantee a perfect rank prediction — since the final rank depends on the performance of all appearing candidates — our model consistently estimates within a narrow band for scores across all difficulty levels. We display a confidence indicator (High / Medium / Low) with each prediction so you can assess reliability for your specific score range.",
  },
  {
    q: "What is the difference between All India Quota (AIQ) and State Quota?",
    a: "All India Quota (AIQ) comprises 15% of MBBS/BDS seats in government medical colleges across India, plus 100% of seats in central institutions like AIIMS and JIPMER. These seats are filled through centralized MCC counseling and are open to candidates from any state. State Quota covers the remaining 85% of government college seats and is filled by each state's own counseling authority, typically giving preference to domicile residents.",
  },
  {
    q: "Can this tool predict my chances for government medical colleges?",
    a: "Yes. Medical Safar pulls verified closing rank data from official MCC and state counseling rounds to calculate your probability of admission at each government college. We classify colleges into three tiers based on your predicted rank relative to their historical cutoff: Dream (closing rank is below your rank — a stretch), Target (within ±500 ranks — competitive), and Safe (closing rank comfortably above your rank — high probability). These ratings are updated after each completed counseling cycle.",
  },
  {
    q: "Do you provide personalized counseling assistance?",
    a: "White Coat subscribers get access to our AI Counseling Assistant — a RAG-powered chatbot trained on official MCC counseling rules, state authority guidelines, and historical round data. It can answer nuanced questions about stray vacancy rounds, upgrade chances, reporting procedures, and branch-specific cutoffs. Expert counselors are also available directly on WhatsApp for one-on-one guidance.",
  },
];

const colorMap: Record<string, string> = {
  emerald: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  cyan:    "border-cyan-500/20    bg-cyan-500/10    text-cyan-400",
  violet:  "border-violet-500/20  bg-violet-500/10  text-violet-400",
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] transition-colors duration-350"
      style={{ WebkitFontSmoothing: "antialiased" }}>

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── Ambient background layer ─────────────────────────────────────── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage: "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Orb 1 — emerald, top-left */}
        <div className="orb-1 absolute -left-32 -top-32 h-[600px] w-[600px] rounded-full bg-emerald-500/20 blur-[140px]" />
        {/* Orb 2 — cyan, top-right */}
        <div className="orb-2 absolute -right-48 top-12 h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[130px]" />
        {/* Orb 3 — violet, bottom center */}
        <div className="orb-3 absolute bottom-0 left-1/2 -translate-x-1/2 h-[400px] w-[700px] rounded-full bg-violet-600/12 blur-[120px]" />
      </div>

      {/* ── Navigation ───────────────────────────────────────────────────── */}
      {/*
        Fixed header — sticky fails here because the page root had overflow-x-hidden
        which creates a new scroll container that breaks sticky positioning.
        We use fixed + a 64px layout spacer below to preserve document flow.
      */}
      <header
        className="fixed top-0 left-0 w-full z-50 backdrop-blur-2xl transition-colors duration-300"
        style={{
          background:   "color-mix(in srgb, var(--background) 82%, transparent)",
          borderBottom: "1px solid color-mix(in srgb, var(--border) 100%, transparent)",
          boxShadow:    "0 1px 0 0 color-mix(in srgb, var(--accent-emerald) 8%, transparent), 0 4px 20px -4px color-mix(in srgb, var(--background) 60%, transparent)",
          willChange:   "transform",
          transform:    "translateZ(0)",
        }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          {/* Logo — light version for dark bg, dark version for light bg */}
          <Link href="/" className="flex-shrink-0">
            <img
              src="/assets/medicalsafar-logo-dark.svg"
              alt="Medical Safar"
              className="h-8 w-auto block dark:hidden"
            />
            <img
              src="/assets/medicalsafar-logo-light.svg"
              alt="Medical Safar"
              className="h-8 w-auto hidden dark:block"
            />
          </Link>

          <nav className="hidden sm:flex items-center gap-7 text-sm text-slate-500 dark:text-slate-400">
            <a href="#how-it-works" className="hover:text-emerald-600 dark:hover:text-white transition-colors">How it works</a>
            <a href="#features"     className="hover:text-emerald-600 dark:hover:text-white transition-colors">Features</a>
            <a href="#faq"          className="hover:text-emerald-600 dark:hover:text-white transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-4">
            {/* Premium theme toggle */}
            <PremiumThemeToggle />

            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-black/[0.09] dark:border-white/10 bg-black/[0.04] dark:bg-white/5 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 backdrop-blur-sm transition-all hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              Sign in
            </Link>
          </div>
        </div>
      </header>

      {/* Layout spacer — exactly matches the fixed header height (h-16 = 64px)
          so the hero content starts below the header, not behind it. */}
      <div className="h-16 shrink-0" aria-hidden="true" />

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <main className="relative z-10 flex flex-1 flex-col">

        {/* Hero */}
        <HeroSection />

        {/* ── Dashboard teaser ───────────────────────────────────────────── */}
        <section className="relative mx-auto w-full max-w-5xl px-6 pb-28">
          <div className="relative rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white/70 dark:bg-[#0c1122]/60 backdrop-blur-xl shadow-xl dark:shadow-2xl overflow-hidden aspect-video flex items-center justify-center">
            {/* Browser chrome */}
            <div className="absolute top-0 inset-x-0 flex items-center gap-2 px-5 py-3 border-b border-slate-200 dark:border-white/[0.06] bg-white/80 dark:bg-[#0c1122]/80">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
              <span className="mx-auto rounded-lg border border-slate-200 dark:border-white/[0.07] bg-slate-100 dark:bg-white/5 px-12 py-0.5 text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                medicalsafar.com/dashboard
              </span>
            </div>
            <div className="flex flex-col items-center gap-3 text-center px-6">
              <img src="/assets/medicalsafar-icon.svg" alt="" aria-hidden className="h-12 w-12 opacity-[0.12]" />
              <p className="text-sm font-medium text-slate-600">Dashboard screenshot coming soon</p>
            </div>
          </div>
        </section>

        {/* ── How It Works ───────────────────────────────────────────────── */}
        <section id="how-it-works" className="relative mx-auto w-full max-w-6xl px-6 py-28">
          <div className="text-center mb-16">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 mb-3">The Process</p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              How Medical Safar Works
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              From your NEET score to a personalised ranked shortlist — in under 30 seconds.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3 relative">
            {/* Connector line */}
            <div className="pointer-events-none hidden sm:block absolute top-10 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" aria-hidden />

            {howItWorks.map(({ step, icon: Icon, title, body }) => (
              <div
                key={step}
                className="glass glass-hover rounded-2xl p-8 flex flex-col gap-5 border border-slate-200 dark:border-transparent shadow-sm dark:shadow-none"
              >
                <div className="flex items-start gap-4">
                  <span className="text-4xl font-black tabular-nums gradient-text-em-cyan leading-none">{step}</span>
                  <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
                    <Icon className="h-4 w-4 text-emerald-500 dark:text-emerald-400" strokeWidth={1.6} />
                  </div>
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-snug">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Feature bento ─────────────────────────────────────────────── */}
        <section id="features" className="relative mx-auto w-full max-w-6xl px-6 py-20">
          <div className="text-center mb-16">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400 mb-3">Platform</p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Everything for NEET Counseling
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {features.map(({ icon: Icon, title, description, color }) => (
              <div
                key={title}
                className="glass glass-hover relative overflow-hidden rounded-2xl p-8 border border-slate-200 dark:border-transparent shadow-sm dark:shadow-none transition-all duration-300 hover:shadow-[0_0_40px_rgba(16,185,129,0.08)]"
              >
                <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-emerald-500/5 blur-2xl" aria-hidden />

                <div className={`mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${colorMap[color]}`}>
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Trust / Why section ────────────────────────────────────────── */}
        <section className="relative mx-auto w-full max-w-6xl px-6 py-20">
          <div className="glass rounded-2xl overflow-hidden border border-slate-200 dark:border-transparent shadow-sm dark:shadow-none">
            <div className="px-10 pt-14 pb-10 text-center border-b border-slate-200 dark:border-white/[0.06]">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400 mb-3">Trust</p>
              <h2 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
                Why Trust Our Predictor?
              </h2>
              <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto text-sm">
                Thousands of aspirants use Medical Safar to make one of the most important decisions of their lives.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-white/[0.05]">
              {trustPoints.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex flex-col gap-4 px-8 py-10">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 dark:border-violet-500/20 bg-violet-50 dark:bg-violet-500/10">
                    <Icon className="h-5 w-5 text-violet-600 dark:text-violet-400" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────────────────────── */}
        <section id="faq" className="relative mx-auto w-full max-w-3xl px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 mb-3">FAQs</p>
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">Frequently Asked Questions</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Everything you need to know about NEET rank prediction and counseling.</p>
          </div>

          <div className="space-y-2">
            {faqs.map(({ q, a }, i) => (
              <details key={i} className="group glass rounded-2xl overflow-hidden border border-slate-200 dark:border-transparent shadow-sm dark:shadow-none">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors [&::-webkit-details-marker]:hidden">
                  <h3 className="text-left">{q}</h3>
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="px-6 pb-6 pt-0">
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ── Bottom CTA ─────────────────────────────────────────────────── */}
        <section className="relative mx-auto w-full max-w-6xl px-6 pb-28 pt-10">
          <div className="relative overflow-hidden glass rounded-3xl px-10 py-20 text-center border border-slate-200 dark:border-transparent shadow-sm dark:shadow-none">
            {/* CTA background glow */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-64 w-96 rounded-full bg-emerald-500/15 blur-[80px]" />
            </div>
            <div className="relative">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 mb-4">Get Started — Free</p>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
                Ready to Find Your Best College?
              </h2>
              <p className="mb-10 text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Join thousands of NEET aspirants who plan smarter with real, ML-powered data.
              </p>
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <Link
                  href="/dashboard"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-10 py-4 text-sm font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-[0_0_50px_rgba(16,185,129,0.5)]"
                >
                  Start predicting now
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  No credit card · Sign in with Google
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-slate-200 dark:border-white/[0.05] py-8 text-center text-xs text-slate-400 dark:text-slate-600">
        © 2026 Medical Safar. All rights reserved.
        <span className="mx-3 opacity-30">·</span>
        <a href="https://www.medicalsafar.com" className="hover:text-slate-400 transition-colors">medicalsafar.com</a>
      </footer>
    </div>
  );
}
