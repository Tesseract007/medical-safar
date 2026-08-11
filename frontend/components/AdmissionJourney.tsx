"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { FileCheck2, ListChecks, ClipboardList, Compass, Trophy } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";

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

function StepCard({
  step,
  icon: Icon,
  title,
  body,
  isActive,
  nodeRef,
}: JourneyStep & { isActive: boolean; nodeRef: React.RefObject<HTMLDivElement | null> }) {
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
        {/* Beam anchor node — AnimatedBeam paths connect to the center of this badge */}
        <div
          ref={nodeRef}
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
// Scroll-reactive timeline with AnimatedBeam connectors
// ---------------------------------------------------------------------------

export default function AdmissionJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSteps, setActiveSteps] = useState<Set<number>>(new Set());

  // Stable per-step refs — beam anchor points (fixed count, declared explicitly
  // rather than in a loop so hook identity never changes across renders).
  const nodeRef0 = useRef<HTMLDivElement>(null);
  const nodeRef1 = useRef<HTMLDivElement>(null);
  const nodeRef2 = useRef<HTMLDivElement>(null);
  const nodeRef3 = useRef<HTMLDivElement>(null);
  const nodeRef4 = useRef<HTMLDivElement>(null);
  const nodeRefs = [nodeRef0, nodeRef1, nodeRef2, nodeRef3, nodeRef4];

  // Scroll progress across the section — drives sequential step activation.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.35"],
  });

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
      <div className="grid gap-5 sm:grid-cols-5 relative">
        {STEPS.map((s, i) => (
          <StepCard key={s.step} {...s} isActive={activeSteps.has(i)} nodeRef={nodeRefs[i]} />
        ))}
      </div>

      {/* Beams connecting Step 1 → 2 → 3 → 4 → 5, each a travelling emerald pulse.
          Declared explicitly (not via .map over the refs array) so no ref value
          is ever read during render — only the stable ref objects are passed. */}
      <AnimatedBeam containerRef={containerRef} fromRef={nodeRef0} toRef={nodeRef1} duration={3} delay={0}   pathColor="#94a3b8" pathOpacity={0.25} pathWidth={2} gradientStartColor="#10b981" gradientStopColor="#10b981" />
      <AnimatedBeam containerRef={containerRef} fromRef={nodeRef1} toRef={nodeRef2} duration={3} delay={0.4} pathColor="#94a3b8" pathOpacity={0.25} pathWidth={2} gradientStartColor="#10b981" gradientStopColor="#10b981" />
      <AnimatedBeam containerRef={containerRef} fromRef={nodeRef2} toRef={nodeRef3} duration={3} delay={0.8} pathColor="#94a3b8" pathOpacity={0.25} pathWidth={2} gradientStartColor="#10b981" gradientStopColor="#10b981" />
      <AnimatedBeam containerRef={containerRef} fromRef={nodeRef3} toRef={nodeRef4} duration={3} delay={1.2} pathColor="#94a3b8" pathOpacity={0.25} pathWidth={2} gradientStartColor="#10b981" gradientStopColor="#10b981" />
    </div>
  );
}
