"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Minus, Layers, ArrowUp, Dna, FlaskConical, Atom } from "lucide-react";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Seeded pseudo-random so avatars are stable across renders */
function seededRng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ---------------------------------------------------------------------------
// Legacy panel — flat cluster of identical dots
// ---------------------------------------------------------------------------

function LegacyPanel({ isInView }: { isInView: boolean }) {
  const rng = seededRng(42);
  const dots = Array.from({ length: 160 }, (_, i) => ({
    id: i,
    x: rng() * 100,
    y: rng() * 100,
  }));

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10">
          <Minus className="h-4 w-4 text-amber-400" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-500/60 mb-0.5">
            Legacy Predictor
          </p>
          <p className="text-sm font-bold text-amber-400/80">The Flat Average</p>
        </div>
      </div>

      {/* Visual — dot cloud */}
      <div className="relative flex-1 min-h-[240px] rounded-xl border border-amber-500/10 bg-amber-500/5 overflow-hidden">
        {/* Static average rank label */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center px-4 z-10 pointer-events-none">
          <div className="h-px flex-1 bg-amber-500/20" />
          <span className="mx-3 text-[10px] font-bold text-amber-400/50 whitespace-nowrap">
            AVG RANK 42,841
          </span>
          <div className="h-px flex-1 bg-amber-500/20" />
        </div>

        {/* 160 dots — static, all same colour, no order */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute inset-4"
        >
          {dots.map((d) => (
            <motion.div
              key={d.id}
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : { scale: 0 }}
              transition={{
                delay: d.id * 0.003,
                duration: 0.2,
                ease: "easeOut",
              }}
              className="absolute h-2 w-2 rounded-full bg-amber-500/30"
              style={{ left: `${d.x}%`, top: `${d.y}%` }}
            />
          ))}
        </motion.div>
      </div>

      {/* Caption */}
      <div className="mt-4 rounded-xl border border-amber-500/10 bg-amber-500/5 p-4">
        <p className="text-xs leading-relaxed text-slate-500">
          <span className="font-bold text-amber-400/70">160 students tied at 716.</span>
          {" "}Legacy tools assign everyone the same average rank — no differentiation, no accuracy.
          The student who aced Biology gets the same number as someone who barely passed it.
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ML panel — animated layered cluster
// ---------------------------------------------------------------------------

const LAYERS = [
  {
    id: "bio",
    label: "High Biology",
    sublabel: "280–360 marks",
    icon: Dna,
    count: 28,
    color: "emerald",
    borderClass: "border-emerald-500/40",
    bgClass: "bg-emerald-500/10",
    dotClass: "bg-emerald-400",
    textClass: "text-emerald-400",
    dimClass: "text-emerald-500/60",
    rankRange: "42,611 – 42,680",
    glowStyle: "0 0 24px rgba(16,185,129,0.25)",
    priority: 1,
    delay: 0.1,
  },
  {
    id: "chem",
    label: "High Chemistry",
    sublabel: "128–172 marks",
    icon: FlaskConical,
    count: 56,
    color: "cyan",
    borderClass: "border-cyan-500/30",
    bgClass: "bg-cyan-500/8",
    dotClass: "bg-cyan-400",
    textClass: "text-cyan-400",
    dimClass: "text-cyan-500/50",
    rankRange: "42,681 – 42,780",
    glowStyle: "0 0 20px rgba(6,182,212,0.18)",
    priority: 2,
    delay: 0.3,
  },
  {
    id: "phy",
    label: "Lower Scores",
    sublabel: "Bio < 260 marks",
    icon: Atom,
    count: 76,
    color: "slate",
    borderClass: "border-slate-700/60",
    bgClass: "bg-slate-800/40",
    dotClass: "bg-slate-600",
    textClass: "text-slate-500",
    dimClass: "text-slate-600",
    rankRange: "42,781 – 42,870",
    glowStyle: "none",
    priority: 3,
    delay: 0.55,
  },
] as const;

function MLPanel({ isInView }: { isInView: boolean }) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/15">
          <Layers className="h-4 w-4 text-emerald-400" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-500/60 mb-0.5">
            Medical Safar AI
          </p>
          <p className="text-sm font-bold text-emerald-300">NTA Priority Sorted</p>
        </div>
      </div>

      {/* Visual — stacked layers */}
      <div className="flex-1 flex flex-col gap-2.5">
        {LAYERS.map((layer) => {
          const Icon = layer.icon;
          const rng = seededRng(layer.priority * 99);
          const dots = Array.from({ length: layer.count }, (_, i) => ({
            id: i,
            x: 4 + rng() * 88,
            y: 15 + rng() * 65,
          }));

          return (
            <motion.div
              key={layer.id}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                delay: layer.delay,
                duration: 0.5,
                ease: "easeOut",
              }}
              className={`relative rounded-xl border ${layer.borderClass} ${layer.bgClass} overflow-hidden`}
              style={{ boxShadow: layer.glowStyle }}
            >
              {/* Priority badge */}
              <div className="absolute right-3 top-3 z-10">
                <span className={`inline-flex items-center gap-1 rounded-full border ${layer.borderClass} ${layer.bgClass} px-2 py-0.5 text-[9px] font-bold ${layer.textClass}`}>
                  <ArrowUp className="h-2.5 w-2.5" />
                  Priority {layer.priority}
                </span>
              </div>

              <div className="flex gap-3 p-3.5">
                {/* Dot cluster */}
                <div className="relative w-28 shrink-0 h-16">
                  {dots.map((d) => (
                    <motion.div
                      key={d.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={isInView ? { scale: 1, opacity: 1 } : {}}
                      transition={{
                        delay: layer.delay + 0.1 + d.id * 0.008,
                        duration: 0.18,
                        ease: "easeOut",
                      }}
                      className={`absolute h-2 w-2 rounded-full ${layer.dotClass}`}
                      style={{ left: `${d.x}%`, top: `${d.y}%` }}
                    />
                  ))}
                </div>

                {/* Meta */}
                <div className="flex flex-col justify-center gap-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Icon className={`h-3 w-3 ${layer.textClass} shrink-0`} strokeWidth={1.8} />
                    <span className={`text-xs font-bold ${layer.textClass}`}>{layer.label}</span>
                  </div>
                  <span className={`text-[10px] ${layer.dimClass}`}>{layer.sublabel}</span>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="text-[9px] text-slate-600 uppercase tracking-wider">Rank band</span>
                    <span className={`text-[10px] font-black tabular-nums ${layer.textClass}`}>
                      {layer.rankRange}
                    </span>
                  </div>
                </div>
              </div>

              {/* Count badge */}
              <div className={`absolute bottom-2.5 right-3 text-[10px] font-black tabular-nums ${layer.dimClass}`}>
                {layer.count} students
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Caption */}
      <div className="mt-4 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.04] p-4">
        <p className="text-xs leading-relaxed text-slate-400">
          <span className="font-bold text-emerald-400">Same score. Different destiny.</span>
          {" "}Our model evaluates exact Biology, Chemistry, and Physics marks to place you in the correct rank band — not an average.
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------

export default function TieBreakerViz() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="mx-auto w-full max-w-5xl px-4 md:px-8 py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center mb-14"
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-400 mb-3">
          How It Actually Works
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
          The Anatomy of a Tie-Breaker
          <span className="ml-3 inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-base font-mono text-slate-400 align-middle">
            Score: 716
          </span>
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto">
          At competitive scores, hundreds of students share the same total. See exactly how legacy
          tools fail — and how our NTA-Priority model sorts the cluster.
        </p>
      </motion.div>

      {/* Dual panel */}
      <div className="grid gap-5 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.05, duration: 0.5, ease: "easeOut" }}
        >
          <LegacyPanel isInView={isInView} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.05, duration: 0.5, ease: "easeOut" }}
        >
          <MLPanel isInView={isInView} />
        </motion.div>
      </div>

      {/* VS divider — only visible on large screens where columns are side by side */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
        className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center pointer-events-none"
        style={{ marginTop: "-calc(50% + 2rem)" }}
      >
        <div className="h-8 w-8 rounded-full border border-white/10 bg-[#0c1122] flex items-center justify-center text-[10px] font-black text-slate-600">
          VS
        </div>
      </motion.div>

      {/* Bottom takeaway */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.9, duration: 0.5, ease: "easeOut" }}
        className="mt-10 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 text-center"
      >
        <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
          This is why switching to{" "}
          <span className="font-bold text-white">Pinpoint Accuracy mode</span>
          {" "}and entering your exact subject marks can shift your predicted rank by hundreds of positions.
          The model doesn&apos;t estimate your subject scores — it uses them as direct features.
        </p>
      </motion.div>
    </section>
  );
}
