"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Zap, Users, Database } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.11, delayChildren: 0.25 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

const stats = [
  { icon: Database, value: "9,180+", label: "NTA-Anchored Training Points" },
  { icon: Zap,      value: "< 2s",   label: "Prediction Time"             },
  { icon: Users,    value: "700+",   label: "Medical Colleges Mapped"     },
];

export default function HeroSection() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="relative mx-auto w-full max-w-6xl px-6 pt-36 pb-24 text-center z-10"
    >
      {/* Eyebrow badge */}
      <motion.div variants={fadeUp} className="flex justify-center mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
          <Sparkles className="h-3 w-3" />
          India&apos;s Most Accurate NEET Rank Predictor · 2026
        </div>
      </motion.div>

      {/* Main headline */}
      <motion.h1
        variants={fadeUp}
        className="mx-auto max-w-5xl text-[clamp(2.8rem,7vw,5.5rem)] font-bold leading-[1.04] tracking-tight"
      >
        <span className="text-slate-900 dark:text-white">Know Your College</span>
        <br />
        <span className="gradient-text-em">Before Counseling</span>
        <br />
        <span className="text-slate-900 dark:text-white">Even Begins</span>
      </motion.h1>

      {/* Sub-heading */}
      <motion.p
        variants={fadeUp}
        className="mx-auto mt-8 max-w-2xl text-[1.1rem] leading-relaxed text-slate-500 dark:text-slate-400"
      >
        ML-powered rank prediction trained on{" "}
        <strong className="text-slate-800 dark:text-slate-200 font-semibold">four years of real NTA data</strong>
        {" "}with index-based rank compression. Instant AIR estimate, 700+ college cutoffs, and
        AI counseling — in under 30 seconds. Free.
      </motion.p>

      {/* CTA buttons */}
      <motion.div
        variants={fadeUp}
        className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
      >
        <Link
          href="/dashboard"
          className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-2xl bg-emerald-500 px-9 py-4 text-sm font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-[0_0_50px_rgba(16,185,129,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
          <Zap className="h-4 w-4 relative" />
          <span className="relative">Predict My Rank — Free</span>
          <ArrowRight className="h-4 w-4 relative transition-transform duration-200 group-hover:translate-x-1" />
        </Link>

        <a
          href="#how-it-works"
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 dark:border-white/10 bg-slate-100/70 dark:bg-white/5 px-9 py-4 text-sm font-semibold text-slate-600 dark:text-slate-300 backdrop-blur-md transition-all duration-200 hover:border-slate-400 dark:hover:border-white/20 hover:bg-slate-200/60 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
        >
          See how it works
        </a>
      </motion.div>

      {/* Stats strip */}
      <motion.div
        variants={fadeUp}
        className="mt-24 grid grid-cols-1 gap-6 border-t border-slate-200 dark:border-white/5 pt-16 sm:grid-cols-3"
      >
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
              <Icon className="h-4 w-4 text-emerald-500 dark:text-emerald-400" strokeWidth={1.8} />
            </div>
            <p className="text-3xl font-black tabular-nums text-slate-900 dark:text-white tracking-tight">{value}</p>
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest">{label}</p>
          </div>
        ))}
      </motion.div>
    </motion.section>
  );
}
