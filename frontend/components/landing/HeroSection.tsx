"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Zap, Users, Database, Headphones } from "lucide-react";
import { openLeadPopup } from "@/components/LeadPopup";

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// Particle assembly stat number
// ---------------------------------------------------------------------------

/** Seeded positions for ambient particles around each stat — deterministic */
const PARTICLE_OFFSETS = [
  [-14, -10], [12, -12], [18, 8], [-16, 6], [6, 16], [-8, 14],
];

function ParticleStat({
  value,
  label,
  icon: Icon,
  delay,
}: {
  value: string;
  label: string;
  icon: typeof Zap;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const chars = value.split("");

  return (
    <div ref={ref} className="flex flex-col items-center gap-2">
      {/* Icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ type: "spring", mass: 0.8, stiffness: 160, damping: 14, delay }}
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10"
      >
        <Icon className="h-4 w-4 text-emerald-500 dark:text-emerald-400" strokeWidth={1.8} />
      </motion.div>

      {/* Number with particle assembly */}
      <div className="relative">
        {/* Ambient particles that converge into the number */}
        {PARTICLE_OFFSETS.map(([ox, oy], i) => (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              width:  i % 2 === 0 ? 3 : 2,
              height: i % 2 === 0 ? 3 : 2,
              left: "50%",
              top:  "50%",
              backgroundColor: i % 3 === 0 ? "#10b981" : i % 3 === 1 ? "#06b6d4" : "#7c3aed",
            }}
            initial={{
              opacity: 0.9,
              x: ox * 2.5,
              y: oy * 2.5,
              scale: 1.4,
              filter: "blur(2px)",
            }}
            animate={isInView ? {
              opacity: 0,
              x: 0,
              y: 0,
              scale: 0,
              filter: "blur(0px)",
            } : {}}
            transition={{
              type: "spring",
              mass: 0.6,
              stiffness: 140,
              damping: 14,
              delay: delay + i * 0.04,
            }}
          />
        ))}

        {/* Character-by-character spring assembly */}
        <p className="text-3xl font-black tabular-nums text-slate-900 dark:text-white tracking-tight inline-flex">
          {chars.map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ scale: 0.55, filter: "blur(10px)", y: 12 }}
              animate={isInView ? { scale: 1, filter: "blur(0px)", y: 0 } : {}}
              transition={{
                type: "spring",
                mass: 0.9,
                stiffness: 120,
                damping: 12,
                delay: delay + i * 0.06,
              }}
            >
              {ch}
            </motion.span>
          ))}
        </p>
      </div>

      {/* Label */}
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: delay + chars.length * 0.06 + 0.1, duration: 0.4 }}
        className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest"
      >
        {label}
      </motion.p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Hero section
// ---------------------------------------------------------------------------

export default function HeroSection() {
  return (
    <section className="relative w-full z-10">
      {/* Ambient CSS glow — full-width, edge-to-edge, no hard edges or boxes */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(5,150,105,0.12),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.15),rgba(255,255,255,0))]"
        aria-hidden
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto w-full max-w-6xl px-6 pt-36 pb-24 text-center"
      >
        {/* Eyebrow badge */}
        <motion.div variants={fadeUp} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            <Sparkles className="h-3 w-3" />
            India&apos;s Most Accurate NEET Rank Predictor · 2026
          </div>
        </motion.div>

        {/* Headline */}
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

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <motion.button
            type="button"
            onClick={() => openLeadPopup()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/20 dark:border-white/10 bg-white/5 dark:bg-white/10 px-9 py-4 text-sm font-semibold text-slate-700 dark:text-slate-200 backdrop-blur-md transition-colors duration-200 hover:bg-white/10 dark:hover:bg-white/20"
          >
            <Headphones className="h-4 w-4" />
            Talk to a Counsellor
          </motion.button>

          <Link
            href="/dashboard"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-2xl bg-emerald-500 px-9 py-4 text-sm font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-[0_0_50px_rgba(16,185,129,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
            <Zap className="h-4 w-4 relative" />
            <span className="relative">Predict My Rank — Free</span>
            <ArrowRight className="h-4 w-4 relative transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* ── Scroll-reactive particle stats ── */}
        <motion.div
          variants={fadeUp}
          className="mt-24 grid grid-cols-1 gap-6 border-t border-slate-200 dark:border-white/5 pt-16 sm:grid-cols-3"
        >
          {stats.map(({ icon, value, label }, i) => (
            <ParticleStat
              key={label}
              icon={icon}
              value={value}
              label={label}
              delay={i * 0.12}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
