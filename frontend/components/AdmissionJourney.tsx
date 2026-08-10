"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { FileCheck2, ListChecks, ClipboardList, Compass, Trophy } from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

type StepIcon = typeof FileCheck2;

interface JourneyStep {
  step: string;
  icon: StepIcon;
  title: string;
  body: string;
}

const STEPS: JourneyStep[] = [
  { step: "01", icon: FileCheck2,    title: "NEET Result",           body: "We help you interpret your score and official rank the moment results are declared." },
  { step: "02", icon: ListChecks,    title: "Shortlist & Budget",    body: "Build a realistic college shortlist matched to your rank, category, and fee budget." },
  { step: "03", icon: ClipboardList, title: "Registration",          body: "Guided registration on KEA, MCC, and relevant state counselling portals — no missed deadlines." },
  { step: "04", icon: Compass,       title: "Choice Filling",        body: "Expert-reviewed choice order to maximise your admission chances in every round." },
  { step: "05", icon: Trophy,        title: "Allotment & Reporting", body: "Document checklist and reporting support at your allotted college — right through to admission." },
];

const TOTAL_STEPS = STEPS.length;

// ---------------------------------------------------------------------------
// Step card
// ---------------------------------------------------------------------------

function StepCard({ step, icon: Icon, title, body, isActive }: JourneyStep & { isActive: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -6, scale: 1.02, transition: { type: "spring", stiffness: 260, damping: 15 } }}
      className={`glass glass-hover relative rounded-2xl p-6 flex flex-col gap-4 border backdrop-blur-xl shadow-sm dark:shadow-none transition-colors duration-300 ${
        isActive
          ? "border-emerald-500/60 dark:border-emerald-500/80 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
          : "border-slate-200 dark:border-white/10"
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`text-2xl font-black tabular-nums leading-none transition-all duration-300 ${
            isActive
              ? "gradient-text-em-cyan drop-shadow-[0_0_8px_rgba(16,185,129,0.65)]"
              : "text-slate-300 dark:text-slate-700"
          }`}
        >
          {step}
        </span>
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
            isActive
              ? "border-emerald-500/50 bg-emerald-500/20 shadow-[0_0_14px_rgba(16,185,129,0.5)]"
              : "border-cyan-500/20 bg-cyan-500/10"
          }`}
        >
          <Icon
            className={`h-4 w-4 transition-colors duration-300 ${
              isActive ? "text-emerald-500 dark:text-emerald-400" : "text-cyan-500 dark:text-cyan-400"
            }`}
            strokeWidth={1.6}
          />
        </div>
      </div>
      <h3 className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">{title}</h3>
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{body}</p>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Scroll-reactive timeline
// ---------------------------------------------------------------------------

export default function AdmissionJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSteps, setActiveSteps] = useState<Set<number>>(new Set());

  // Progress beam fills as the section travels through the scroll viewport.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.35"],
  });

  const beamScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Toggle each step's active glow once the beam reaches its position.
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = new Set<number>();
    for (let i = 0; i < TOTAL_STEPS; i++) {
      const threshold = i / (TOTAL_STEPS - 1);
      if (latest >= threshold) next.add(i);
    }
    setActiveSteps((prev) => {
      if (prev.size === next.size && [...prev].every((v) => next.has(v))) return prev;
      return next;
    });
  });

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop horizontal beam track */}
      <div
        className="pointer-events-none hidden sm:block absolute top-10 left-[10%] right-[10%] h-px bg-slate-200 dark:bg-white/10"
        aria-hidden
      />
      <motion.div
        className="pointer-events-none hidden sm:block absolute top-10 left-[10%] right-[10%] h-px origin-left bg-gradient-to-r from-emerald-500 to-cyan-400"
        style={{ scaleX: beamScale }}
        aria-hidden
      />

      {/* Mobile vertical beam track — left margin */}
      <div
        className="pointer-events-none sm:hidden absolute left-4 top-2 bottom-2 w-px bg-slate-200 dark:bg-white/10"
        aria-hidden
      />
      <motion.div
        className="pointer-events-none sm:hidden absolute left-4 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-emerald-500 to-cyan-400"
        style={{ scaleY: beamScale }}
        aria-hidden
      />

      <div className="grid gap-5 sm:grid-cols-5 relative pl-10 sm:pl-0">
        {STEPS.map((s, i) => (
          <StepCard key={s.step} {...s} isActive={activeSteps.has(i)} />
        ))}
      </div>
    </div>
  );
}
