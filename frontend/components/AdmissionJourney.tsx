"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileCheck2, ListChecks, ClipboardList, Compass, Trophy } from "lucide-react";

type StepIcon = typeof FileCheck2;

interface JourneyStep {
  step: string;
  short: string;
  icon: StepIcon;
  title: string;
  body: string;
  detail: string;
}

const STEPS: JourneyStep[] = [
  {
    step: "01",
    short: "Result",
    icon: FileCheck2,
    title: "NEET Result",
    body: "We help you interpret your score and official rank the moment results are declared.",
    detail: "Score-to-rank mapping, category-wise percentile context, and a first-pass college probability band — ready before counselling portals open.",
  },
  {
    step: "02",
    short: "Shortlist",
    icon: ListChecks,
    title: "Shortlist & Budget",
    body: "Build a realistic college shortlist matched to your rank, category, and fee budget.",
    detail: "Dream / Target / Safe buckets across KEA, MCC, Management, and NRI — filtered by home state, category, and what your family can actually pay.",
  },
  {
    step: "03",
    short: "Registration",
    icon: ClipboardList,
    title: "Registration",
    body: "Guided registration on KEA, MCC, and relevant state counselling portals — no missed deadlines.",
    detail: "Document checklist, portal walkthroughs, and deadline alerts so a missed OTP or unsigned affidavit never costs you a round.",
  },
  {
    step: "04",
    short: "Choice Filling",
    icon: Compass,
    title: "Choice Filling",
    body: "Expert-reviewed choice order to maximise your admission chances in every round.",
    detail: "We reorder your list against historical closing ranks and freeze a lock-ready sequence before the portal countdown hits zero.",
  },
  {
    step: "05",
    short: "Reporting",
    icon: Trophy,
    title: "Allotment & Reporting",
    body: "Document checklist and reporting support at your allotted college — right through to admission.",
    detail: "Allotment letter, fee payment, original documents, and reporting-day logistics — we stay on the call until you are admitted.",
  },
];

const AUTO_MS = 5000;

function StepGraphic({ index }: { index: number }) {
  const labels = ["AIR", "LIST", "PORTAL", "CHOICE", "SEAT"];
  return (
    <div
      aria-hidden
      className="relative overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-br from-white/80 via-emerald-50/40 to-cyan-50/30 p-4 dark:border-white/[0.08] dark:from-white/[0.05] dark:via-emerald-500/[0.07] dark:to-cyan-500/[0.04]"
    >
      <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-400/25" />
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
        Step snapshot
      </p>
      <div className="flex items-end gap-1.5">
        {labels.map((label, i) => (
          <div key={label} className="flex flex-1 flex-col items-center gap-1.5">
            <div
              className={`w-full rounded-md ${
                i === index
                  ? "h-16 bg-gradient-to-t from-emerald-500 to-cyan-400"
                  : "h-8 bg-slate-200/80 dark:bg-white/10"
              }`}
            />
            <span
              className={`text-[8px] font-bold uppercase tracking-wide ${
                i === index ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400 dark:text-slate-600"
              }`}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdmissionJourney() {
  const [active, setActive] = useState(0);
  const pausedRef = useRef(false);
  const current = STEPS[active];
  const Icon = current.icon;

  useEffect(() => {
    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      setActive((prev) => (prev + 1) % STEPS.length);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, []);

  function selectStep(index: number) {
    pausedRef.current = true;
    setActive(index);
  }

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_2fr]">
      <ol className="flex flex-col gap-1.5">
        {STEPS.map((s, i) => {
          const isActive = i === active;
          return (
            <li key={s.step}>
              <button
                type="button"
                onClick={() => selectStep(i)}
                className={`relative flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left transition-colors ${
                  isActive
                    ? "bg-emerald-500/10 dark:bg-emerald-500/[0.08]"
                    : "hover:bg-slate-100/80 dark:hover:bg-white/[0.04]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="journeyActiveBar"
                    className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.7)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className={`text-lg font-black tabular-nums ${
                    isActive
                      ? "gradient-text-em-cyan"
                      : "text-slate-300 dark:text-slate-600"
                  }`}
                >
                  {s.step}
                </span>
                <span
                  className={`text-sm font-semibold ${
                    isActive ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {s.short}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative min-h-[280px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, x: 24, filter: "blur(4px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -16, filter: "blur(4px)" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative z-10 flex h-full flex-col gap-5 overflow-hidden rounded-3xl border border-slate-200/80 p-7 shadow-sm dark:border-white/10 dark:shadow-none sm:p-8"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 shadow-[0_0_18px_rgba(16,185,129,0.25)]">
                <Icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" strokeWidth={1.6} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                  Step {current.step}
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  {current.title}
                </h3>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{current.body}</p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{current.detail}</p>
            <StepGraphic index={active} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
