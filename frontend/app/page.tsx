import type { Metadata } from "next";
import Link from "next/link";
import { Brain, TableProperties, Compass, ClipboardList, TrendingUp, ShieldCheck, ChevronDown } from "lucide-react";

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
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR",
      },
      "provider": {
        "@type": "Organization",
        "name": "Medical Safar",
        "url": "https://www.medicalsafar.com",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.medicalsafar.com/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How accurate is the NEET Rank Predictor for 2026?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our predictor uses machine learning models trained on four consecutive years of real NEET examination data (2022–2025), including All-India rank distributions, score-to-rank conversion patterns, and year-on-year difficulty normalization. While no tool can guarantee a perfect rank prediction — since the final rank depends on the performance of all appearing candidates — our model consistently estimates within a narrow band for scores across all difficulty levels. We display a confidence indicator (High / Medium / Low) with each prediction so you can assess reliability for your specific score range.",
          },
        },
        {
          "@type": "Question",
          "name": "What is the difference between All India Quota (AIQ) and State Quota?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "All India Quota (AIQ) comprises 15% of MBBS/BDS seats in government medical colleges across India, plus 100% of seats in central institutions like AIIMS and JIPMER. These seats are filled through centralized MCC counseling and are open to candidates from any state. State Quota covers the remaining 85% of government college seats and is filled by each state's own counseling authority, typically giving preference to domicile residents. Management and NRI quotas are separate and apply primarily to private and deemed universities. Your home state and AIR both determine which quota you're eligible to compete in.",
          },
        },
        {
          "@type": "Question",
          "name": "Can this tool predict my chances for government medical colleges?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Medical Safar pulls verified closing rank data from official MCC and state counseling rounds to calculate your probability of admission at each government college. We classify colleges into three tiers based on your predicted rank relative to their historical cutoff: Dream (closing rank is below your rank — a stretch), Target (within ±500 ranks — competitive), and Safe (closing rank comfortably above your rank — high probability). These ratings are updated after each completed counseling cycle to reflect the most recent data available.",
          },
        },
        {
          "@type": "Question",
          "name": "Do you provide personalized counseling assistance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "White Coat subscribers get access to our AI Counseling Assistant — a RAG-powered chatbot trained on official MCC counseling rules, state authority guidelines, and historical round data. It can answer nuanced questions about stray vacancy rounds, upgrade chances, reporting procedures, and branch-specific cutoffs. Additionally, our expert counselors are available directly on WhatsApp for one-on-one guidance — click the WhatsApp button on any page to start a conversation with a real counselor who can review your specific profile.",
          },
        },
      ],
    },
  ],
};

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
        {/* JSON-LD structured data for Google Rich Snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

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

        {/* ── How Medical Safar Works ──────────────────────────────────── */}
        <section className="relative mx-auto w-full max-w-5xl px-4 md:px-8 py-20">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-3">
              How Medical Safar Works
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              From your NEET score to a ranked shortlist of colleges — in under 30 seconds.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 relative">
            {/* Connector line (desktop only) */}
            <div className="pointer-events-none hidden sm:block absolute top-10 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" aria-hidden="true" />

            {[
              {
                step: "01",
                icon: ClipboardList,
                title: "Enter Your Expected NEET Score",
                body: "Type your anticipated score out of 720 — whether it's your actual exam result or a projected mock score. No sign-up needed to see your first prediction.",
              },
              {
                step: "02",
                icon: TrendingUp,
                title: "Advanced ML Rank Prediction",
                body: "Our models are trained on four years of real NEET data (2022–2025), accounting for difficulty normalization, category distribution, and year-over-year rank shift. This is not a simple formula — it is a data-driven estimate.",
              },
              {
                step: "03",
                icon: Compass,
                title: "AI-Powered College Counseling",
                body: "Based on your All-India Rank and category (General / OBC / SC / ST / EWS), we surface the most relevant MBBS, BDS, and BAMS colleges under AIQ and State Quota — with real historical closing ranks, fees, and a chance rating for each.",
              },
            ].map(({ step, icon: Icon, title, body }) => (
              <div key={step} className="relative flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-8 backdrop-blur-sm hover:border-emerald-500/30 transition-colors duration-300">
                <div className="flex items-start gap-4">
                  <span className="shrink-0 text-3xl font-black tabular-nums text-transparent bg-clip-text bg-gradient-to-b from-emerald-400 to-emerald-700 leading-none">
                    {step}
                  </span>
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
                    <Icon className="h-4 w-4 text-emerald-400" strokeWidth={1.5} />
                  </div>
                </div>
                <h3 className="text-base font-semibold text-white leading-snug">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Why Trust Our Predictor ───────────────────────────────────── */}
        <section className="relative mx-auto w-full max-w-5xl px-4 md:px-8 py-20">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm overflow-hidden">
            <div className="px-8 pt-12 pb-8 text-center border-b border-slate-800">
              <h2 className="text-3xl font-bold tracking-tight text-white mb-3">
                Why Trust Our Predictor?
              </h2>
              <p className="text-slate-400 max-w-lg mx-auto">
                Thousands of aspirants use Medical Safar to make one of the most important decisions of their lives. Here is why they trust us.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
              {[
                {
                  icon: TrendingUp,
                  title: "Data-Driven Accuracy",
                  body: "Our rank predictions are built on verified MCC, JOSAA, and state authority cutoff data spanning four NEET cycles. We update the dataset after every official counseling round so predictions stay current.",
                },
                {
                  icon: ShieldCheck,
                  title: "Transparent & Unbiased",
                  body: "We display real historical closing ranks — not estimates from colleges. Our Chances rating (Dream / Target / Safe) is calculated purely from your rank vs. the cutoff, with no sponsored placements.",
                },
                {
                  icon: Brain,
                  title: "Personalised Guidance",
                  body: "Medical Safar factors in your reservation category, home state, preferred branch, and target quota to surface the colleges most relevant to you — not a generic list sorted by rank.",
                },
              ].map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex flex-col gap-4 px-8 py-10">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
                    <Icon className="h-5 w-5 text-emerald-400" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-base font-semibold text-white">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────────────────────────── */}
        <section className="relative mx-auto w-full max-w-3xl px-4 md:px-8 py-20">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400">
              Everything you need to know about NEET rank prediction and counseling.
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                q: "How accurate is the NEET Rank Predictor for 2026?",
                a: "Our predictor uses machine learning models trained on four consecutive years of real NEET examination data (2022–2025), including All-India rank distributions, score-to-rank conversion patterns, and year-on-year difficulty normalization. While no tool can guarantee a perfect rank prediction — since the final rank depends on the performance of all appearing candidates — our model consistently estimates within a narrow band for scores across all difficulty levels. We display a confidence indicator (High / Medium / Low) with each prediction so you can assess reliability for your specific score range.",
              },
              {
                q: "What is the difference between All India Quota (AIQ) and State Quota?",
                a: "All India Quota (AIQ) comprises 15% of MBBS/BDS seats in government medical colleges across India, plus 100% of seats in central institutions like AIIMS and JIPMER. These seats are filled through centralized MCC counseling and are open to candidates from any state. State Quota covers the remaining 85% of government college seats and is filled by each state's own counseling authority, typically giving preference to domicile residents. Management and NRI quotas are separate and apply primarily to private and deemed universities. Your home state and AIR both determine which quota you're eligible to compete in.",
              },
              {
                q: "Can this tool predict my chances for government medical colleges?",
                a: "Yes. Medical Safar pulls verified closing rank data from official MCC and state counseling rounds to calculate your probability of admission at each government college. We classify colleges into three tiers based on your predicted rank relative to their historical cutoff: Dream (closing rank is below your rank — a stretch), Target (within ±500 ranks — competitive), and Safe (closing rank comfortably above your rank — high probability). These ratings are updated after each completed counseling cycle to reflect the most recent data available.",
              },
              {
                q: "Do you provide personalized counseling assistance?",
                a: "White Coat subscribers get access to our AI Counseling Assistant — a RAG-powered chatbot trained on official MCC counseling rules, state authority guidelines, and historical round data. It can answer nuanced questions about stray vacancy rounds, upgrade chances, reporting procedures, and branch-specific cutoffs. Additionally, our expert counselors are available directly on WhatsApp for one-on-one guidance — click the WhatsApp button on any page to start a conversation with a real counselor who can review your specific profile.",
              },
            ].map(({ q, a }, i) => (
              <details
                key={i}
                className="group rounded-xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm overflow-hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-sm font-semibold text-white hover:text-emerald-400 transition-colors [&::-webkit-details-marker]:hidden">
                  <h3 className="text-left">{q}</h3>
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="px-6 pb-6 pt-0">
                  <p className="text-sm leading-relaxed text-slate-400">{a}</p>
                </div>
              </details>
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
