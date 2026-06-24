"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Cpu, Zap, TrendingDown, TrendingUp, AlertTriangle,
  CheckCircle2, EyeOff, Eye, AlertCircle, ShieldCheck,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const rows = [
  {
    category: "Core Engine",
    legacyIcon: Cpu,
    legacyTitle: "Static Lookup Table",
    legacyBody: "Averages historical score-to-rank data across years with no pattern learning or difficulty adjustment.",
    msIcon: Zap,
    msTitle: "Random Forest ML Model",
    msBody: "9,180-point dataset trained with scikit-learn, capturing non-linear density patterns across 3 exam cycles.",
  },
  {
    category: "Score Volatility",
    legacyIcon: TrendingDown,
    legacyTitle: "Ignores Year-on-Year Shift",
    legacyBody: "Applies a single average curve to all years, inflating predicted ranks when difficulty spikes (e.g., 2025's max of 686).",
    msIcon: TrendingUp,
    msTitle: "Year-Context Features",
    msBody: "Each prediction includes the year's total applicants and difficulty proxy — the model re-calibrates for 2026's projected cohort of 25L.",
  },
  {
    category: "Ghost Density Fix",
    legacyIcon: AlertTriangle,
    legacyTitle: "Reserves Rank Space for Phantoms",
    legacyBody: "Assigns rank density to scores like 718, 719, 717 — which cannot exist under NTA +4/−1 marking — artificially compressing adjacent valid scores.",
    msIcon: CheckCircle2,
    msTitle: "Index-Based Rank Compression",
    msBody: "Six mathematically impossible scores are purged from training data. Rank density is then re-interpolated over the valid score array only.",
  },
  {
    category: "Tie-Breaker Logic",
    legacyIcon: EyeOff,
    legacyTitle: "Blind to Subject Marks",
    legacyBody: "Uses only the total score. At high-density bands (650–720), hundreds of students share the same total — tie-breaking is ignored entirely.",
    msIcon: Eye,
    msTitle: "NTA Priority Rule Aware",
    msBody: "Pinpoint Accuracy mode feeds exact Biology, Chemistry, and Physics marks into the model, resolving tie-breaker density at the ML layer.",
  },
  {
    category: "The Verdict",
    legacyIcon: AlertCircle,
    legacyTitle: "Dangerous False Hope",
    legacyBody: "An inflated, uncontextualised rank estimate built on stale averages can lead students to mis-target colleges and miss genuine opportunities.",
    msIcon: ShieldCheck,
    msTitle: "Data-Driven Reality",
    msBody: "A conservative, scientifically anchored estimate with explicit variance bands and confidence tiers. We tell you what we don't know, too.",
    isVerdict: true,
  },
];

// ---------------------------------------------------------------------------
// Animation
// ---------------------------------------------------------------------------

const rowVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function TransparencyReport() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="mx-auto w-full max-w-5xl px-4 md:px-8 py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center mb-14"
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-400 mb-3">
          Transparency Report
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
          Why We Are Different
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl mx-auto">
          A direct, point-by-point comparison of our ML architecture against the interpolation-based
          &ldquo;predictors&rdquo; that still rely on averaging historical tables.
        </p>
      </motion.div>

      {/* Column labels */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="hidden sm:grid sm:grid-cols-[1fr_2fr_2fr] gap-4 mb-3 px-2"
      >
        <div />
        <div className="flex items-center gap-2">
          <AlertCircle className="h-3.5 w-3.5 text-amber-500/60 shrink-0" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500/60">
            Legacy Predictors
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Medical Safar AI
          </span>
        </div>
      </motion.div>

      {/* Comparison rows */}
      <div className="space-y-3">
        {rows.map((row, i) => (
          <motion.div
            key={row.category}
            custom={i}
            variants={rowVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {row.isVerdict ? (
              /* ── Verdict row ── */
              <div
                className="rounded-2xl p-[1px]"
                style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.5) 0%, rgba(6,182,212,0.3) 100%)" }}
              >
                <div className="rounded-2xl bg-slate-50 dark:bg-[#0a1628] p-1">
                  <div className="grid sm:grid-cols-2 gap-1">
                    {/* Legacy verdict */}
                    <div className="rounded-xl bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/10 p-5 flex flex-col gap-3 opacity-75 dark:opacity-70">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-300 dark:border-amber-500/20 bg-amber-100 dark:bg-amber-500/10">
                          <AlertCircle className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                        </div>
                        <div>
                          <p className="text-[9px] font-bold uppercase tracking-wider text-amber-500/70 mb-0.5">Legacy Predictor Verdict</p>
                          <p className="text-sm font-bold text-amber-600 dark:text-amber-400 line-through decoration-amber-400/40">{row.legacyTitle}</p>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed text-slate-600">{row.legacyBody}</p>
                    </div>
                    {/* MS verdict */}
                    <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/[0.08] border border-emerald-200 dark:border-emerald-500/20 p-5 flex flex-col gap-3 shadow-sm dark:shadow-[0_0_30px_rgba(16,185,129,0.08)]">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-300 dark:border-emerald-500/30 bg-emerald-100 dark:bg-emerald-500/15">
                          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div>
                          <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-600/60 dark:text-emerald-500/60 mb-0.5">Medical Safar Verdict</p>
                          <p className="text-sm font-black text-emerald-700 dark:text-emerald-400">{row.msTitle}</p>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{row.msBody}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* ── Standard row ── */
              <div className="grid sm:grid-cols-[1fr_2fr_2fr] gap-3 items-stretch">
                {/* Category label */}
                <div className="flex sm:flex-col items-center sm:items-start sm:justify-center gap-2 px-1">
                  <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-600">{row.category}</p>
                  <div className="h-px flex-1 sm:hidden bg-slate-200 dark:bg-white/[0.05]" />
                </div>

                {/* Legacy side — muted, amber-tinted */}
                <div className="rounded-xl border border-amber-200 dark:border-amber-500/10 bg-amber-50 dark:bg-amber-500/5 p-4 flex flex-col gap-2.5 opacity-70 hover:opacity-90 dark:hover:opacity-80 transition-opacity duration-200">
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-amber-300 dark:border-amber-500/15 bg-amber-100 dark:bg-amber-500/10">
                      <row.legacyIcon className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400/70" />
                    </div>
                    <p className="text-xs font-bold text-amber-700 dark:text-amber-400/80 leading-tight">{row.legacyTitle}</p>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-600">{row.legacyBody}</p>
                </div>

                {/* Medical Safar side */}
                <div className="rounded-xl border border-emerald-200 dark:border-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/[0.06] p-4 flex flex-col gap-2.5 shadow-sm dark:shadow-[0_0_20px_rgba(16,185,129,0.06)]">
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-emerald-300 dark:border-emerald-500/30 bg-emerald-100 dark:bg-emerald-500/15">
                      <row.msIcon className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <p className="text-xs font-black text-emerald-700 dark:text-emerald-300 leading-tight">{row.msTitle}</p>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">{row.msBody}</p>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Footer note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: rows.length * 0.1 + 0.2, duration: 0.4 }}
        className="mt-8 text-center text-[11px] text-slate-400 dark:text-slate-600"
      >
        All architecture details above are verifiable in our open-source training pipeline.
        <span className="mx-2 opacity-40">·</span>
        Data anchored to official NTA rank cards.
      </motion.p>
    </section>
  );
}
