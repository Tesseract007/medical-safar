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
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ type: "spring", mass: 0.8, stiffness: 160, damping: 14, delay }}
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10"
      >
        <Icon className="h-4 w-4 text-emerald-500 dark:text-emerald-400" strokeWidth={1.8} />
      </motion.div>

      <div className="relative">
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
// Isometric Rank Predictor mock — glass skeleton floating on the hero flank
// ---------------------------------------------------------------------------

function PredictorMock() {
  return (
    <motion.div
      variants={fadeUp}
      className="relative mx-auto w-full max-w-[380px] lg:max-w-none"
      style={{ perspective: 1200 }}
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative will-change-transform"
        style={{
          transform: "rotateX(8deg) rotateY(-14deg) rotateZ(2deg)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Soft drop shadow plane under the card */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-6 -bottom-10 h-16 rounded-[50%] bg-emerald-600/10 blur-2xl dark:bg-emerald-400/20"
        />

        <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/70 p-5 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0c1122]/75 dark:shadow-[0_30px_80px_-12px_rgba(16,185,129,0.25)]">
          {/* Top chrome bar */}
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
              Rank Calculator
            </span>
          </div>

          {/* Score input skeleton */}
          <div className="mb-4 rounded-2xl border border-slate-200/70 bg-slate-50/80 px-4 py-3 dark:border-white/[0.07] dark:bg-white/[0.04]">
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              NEET Score
            </p>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-black tabular-nums tracking-tight text-slate-900 dark:text-white">
                612
              </span>
              <span className="text-xs font-medium text-slate-400 dark:text-slate-500">/ 720</span>
            </div>
          </div>

          {/* Rank result skeleton */}
          <div className="mb-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.07] p-4 dark:border-emerald-500/25 dark:bg-emerald-500/10">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-emerald-600/80 dark:text-emerald-400/70">
              Official 2026 Rank Bracket
            </p>
            <p className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-4xl font-black tabular-nums tracking-tight text-transparent dark:from-emerald-400 dark:to-cyan-400">
              #4,820
            </p>
            <p className="mt-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Strong All-India Quota prospects
            </p>
          </div>

          {/* Mini college rows */}
          <div className="space-y-2">
            {[
              { name: "AIIMS Delhi", chance: "Target", tone: "sky" },
              { name: "JIPMER Puducherry", chance: "Safe", tone: "emerald" },
              { name: "KMC Manipal", chance: "Dream", tone: "rose" },
            ].map(({ name, chance, tone }) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-xl border border-slate-200/60 bg-white/50 px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.03]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-7 w-7 rounded-lg bg-slate-200/80 dark:bg-white/10" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{name}</span>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${
                    tone === "emerald"
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : tone === "sky"
                        ? "bg-sky-500/10 text-sky-600 dark:text-sky-400"
                        : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {chance}
                </span>
              </div>
            ))}
          </div>

          {/* CTA skeleton bar */}
          <div className="mt-4 h-10 w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-90" />
        </div>
      </motion.div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Hero section
// ---------------------------------------------------------------------------

export default function HeroSection() {
  return (
    <section className="relative w-full z-10 overflow-hidden">
      {/* Ambient radial wash */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(5,150,105,0.12),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.15),rgba(255,255,255,0))]"
        aria-hidden
      />

      {/* Ambient glow orbs — soft in light, luminous in dark */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-16 -z-10 h-[420px] w-[420px] rounded-full bg-emerald-400/25 blur-[110px] dark:bg-emerald-500/30"
        animate={{ x: [0, 36, -18, 0], y: [0, -28, 22, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-40 -z-10 h-[380px] w-[380px] rounded-full bg-cyan-400/20 blur-[120px] dark:bg-cyan-500/25"
        animate={{ x: [0, -30, 24, 0], y: [0, 32, -20, 0], scale: [1, 0.94, 1.06, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-8 left-1/3 -z-10 h-[280px] w-[280px] rounded-full bg-teal-400/15 blur-[100px] dark:bg-teal-400/20"
        animate={{ x: [0, 20, -28, 0], y: [0, -16, 18, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto w-full max-w-6xl px-6 pt-36 pb-24"
      >
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* ── Copy column ── */}
          <div className="text-center lg:text-left">
            <motion.div variants={fadeUp} className="mb-8 flex justify-center lg:justify-start">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                <Sparkles className="h-3 w-3" />
                India&apos;s Most Accurate NEET Rank Predictor · 2026
              </div>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mx-auto max-w-5xl text-[clamp(2.6rem,6.5vw,4.8rem)] font-bold leading-[1.04] tracking-tight lg:mx-0"
            >
              <span className="text-slate-900 dark:text-white">Know Your College</span>
              <br />
              <span className="gradient-text-em">Before Counseling</span>
              <br />
              <span className="text-slate-900 dark:text-white">Even Begins</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-8 max-w-xl text-[1.1rem] leading-relaxed text-slate-500 dark:text-slate-400 lg:mx-0"
            >
              ML-powered rank prediction trained on{" "}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">four years of real NTA data</strong>
              {" "}with index-based rank compression. Instant AIR estimate, 700+ college cutoffs, and
              AI counseling — in under 30 seconds. Free.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <motion.button
                type="button"
                onClick={() => openLeadPopup()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300/80 bg-white/60 px-9 py-4 text-sm font-semibold text-slate-700 backdrop-blur-md transition-colors duration-200 hover:bg-white/90 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20"
              >
                <Headphones className="h-4 w-4" />
                Talk to a Counsellor
              </motion.button>

              <Link
                href="/dashboard"
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-2xl bg-emerald-500 px-9 py-4 text-sm font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-[0_0_50px_rgba(16,185,129,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                <Zap className="relative h-4 w-4" />
                <span className="relative">Predict My Rank — Free</span>
                <ArrowRight className="relative h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* ── 3D mock column ── */}
          <div className="hidden sm:block">
            <PredictorMock />
          </div>
        </div>

        {/* ── Scroll-reactive particle stats ── */}
        <motion.div
          variants={fadeUp}
          className="mt-24 grid grid-cols-1 gap-6 border-t border-slate-200 pt-16 dark:border-white/5 sm:grid-cols-3"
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
