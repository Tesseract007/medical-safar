import type { Metadata } from "next";
import Link from "next/link";
import { Brain, TableProperties, Compass } from "lucide-react";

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

const features = [
  {
    icon: Brain,
    title: "AI Rank Prediction",
    description:
      "Enter your NEET score and instantly see your predicted all-India rank powered by our ML model trained on real exam data.",
  },
  {
    icon: TableProperties,
    title: "College Predictor",
    description:
      "Filter 700+ medical colleges by category, quota, and state. See closing ranks, fees, and your personalised chances at a glance.",
  },
  {
    icon: Compass,
    title: "Counseling Assistant",
    description:
      "Round-wise seat predictions for AIQ and state quotas — drag, reorder, and export your choice list for MCC counseling.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">
      {/* Sticky nav */}
      <header className="sticky top-0 z-20 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 md:px-8">
          <Link href="/" className="flex-shrink-0">
            {/* Always show light logo — page is always dark */}
            <img
              src="/assets/medicalsafar-logo-light.svg"
              alt="Medical Safar"
              className="h-8 w-auto"
            />
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-1.5 text-sm font-medium text-slate-200 transition-all hover:bg-slate-700 hover:text-white hover:-translate-y-0.5"
          >
            Sign in
          </Link>
        </div>
      </header>

      <main className="relative flex flex-1 flex-col overflow-hidden">
        {/* ── Ambient background layer ──────────────────────────────────── */}
        {/* Dot grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right,#64748b 1px,transparent 1px),linear-gradient(to bottom,#64748b 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Emerald radial glow */}
        <div
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-20 w-[600px] h-[300px] rounded-full bg-emerald-500/20 blur-[120px]"
          aria-hidden="true"
        />

        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-7 px-4 md:px-8 pt-28 pb-16 text-center">
          {/* Badge */}
          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 tracking-wide uppercase">
            Free for NEET 2025
          </span>

          {/* Headline */}
          <h1 className="max-w-2xl text-5xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Know your college before{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">
              counseling begins
            </span>
          </h1>

          <p className="max-w-xl text-lg text-slate-400 leading-relaxed">
            India&apos;s most accurate NEET rank predictor and college counseling
            tool — built on real cutoff data from JOSAA, MCC, and state
            authorities.
          </p>

          {/* CTAs */}
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-emerald-500 px-8 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-emerald-400 hover:-translate-y-0.5 shadow-[0_0_30px_rgba(16,185,129,0.25)] hover:shadow-[0_0_40px_rgba(16,185,129,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              Predict my rank
            </Link>
            <a
              href="#features"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/30 px-8 text-sm font-medium text-white backdrop-blur-md transition-all hover:bg-slate-800/50"
            >
              See how it works
            </a>
          </div>

          <p className="text-xs text-slate-500">
            No credit card required &nbsp;·&nbsp; Sign in with Google in one click
          </p>

          {/* ── Dashboard mockup / teaser ──────────────────────────────── */}
          <div className="mt-8 w-full max-w-5xl mx-auto rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl shadow-2xl overflow-hidden aspect-video flex items-center justify-center relative">
            {/* Fake browser chrome bar */}
            <div className="absolute top-0 inset-x-0 flex items-center gap-1.5 px-4 py-2.5 border-b border-slate-800 bg-slate-900/80">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
              <span className="mx-auto rounded-md border border-slate-700 bg-slate-800 px-16 py-0.5 text-[10px] text-slate-500">
                medicalsafar.in/dashboard
              </span>
            </div>

            {/* Placeholder content — swap with actual screenshot */}
            <div className="flex flex-col items-center gap-4 px-6 text-center">
              <img
                src="/assets/medicalsafar-icon.svg"
                alt=""
                aria-hidden="true"
                className="h-14 w-14 opacity-20"
              />
              <p className="text-sm font-medium text-slate-500">
                Dashboard preview coming soon
              </p>
              <p className="text-xs text-slate-600 max-w-xs">
                Replace this div with your actual screenshot or a Next.js{" "}
                <code className="font-mono text-emerald-600">&lt;Image&gt;</code>
              </p>
            </div>
          </div>
        </section>

        {/* ── Bento Feature Grid ────────────────────────────────────────── */}
        <section id="features" className="relative mx-auto w-full max-w-5xl px-4 md:px-8 py-20">
          <h2 className="mb-12 text-center text-2xl font-bold tracking-tight text-white">
            Everything you need for NEET counseling
          </h2>

          <div className="grid gap-6 sm:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-8 backdrop-blur-sm transition-colors duration-300 hover:border-emerald-500/30"
              >
                {/* Blob texture — top-right corner */}
                <div
                  className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full bg-emerald-500/5 blur-2xl"
                  aria-hidden="true"
                />

                {/* Icon */}
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
                  <Icon className="h-5 w-5 text-emerald-400" strokeWidth={1.5} />
                </div>

                <h3 className="mb-2 text-sm font-semibold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Bottom CTA ────────────────────────────────────────────────── */}
        <section className="relative mx-auto w-full max-w-5xl px-4 md:px-8 py-24 text-center">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm px-8 py-16">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white">
              Ready to find your best college?
            </h2>
            <p className="mb-8 text-slate-400">
              Join thousands of NEET aspirants who plan smarter with real data.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-emerald-500 px-10 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-emerald-400 hover:-translate-y-0.5 shadow-[0_0_30px_rgba(16,185,129,0.25)] hover:shadow-[0_0_40px_rgba(16,185,129,0.4)]"
            >
              Start predicting now
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-600">
        © 2026 Medical Safar. All rights reserved.
      </footer>
    </div>
  );
}
