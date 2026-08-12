"use client";

import type { ReactNode } from "react";
import { ClipboardList, TrendingUp, Compass } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Enter Your Expected NEET Score",
    body: "Type your anticipated score out of 720, or switch to Advanced Mode to enter exact Biology, Chemistry, and Physics marks for pinpoint tie-breaker precision.",
    visual: "score" as const,
  },
  {
    step: "02",
    icon: TrendingUp,
    title: "ML Model Computes Your AIR",
    body: "Our RandomForest model — trained on 9,180 NTA-anchored data points with index-based rank compression — calculates your All-India Rank along with a realistic variance band.",
    visual: "air" as const,
  },
  {
    step: "03",
    icon: Compass,
    title: "Explore Your College Landscape",
    body: "See matched MBBS, BDS, and BAMS colleges under AIQ and State Quota with historical closing ranks, annual fees, and your admission probability for each — personalised to your category.",
    visual: "colleges" as const,
  },
];

const slide = {
  left: {
    hidden: { opacity: 0, x: -48, filter: "blur(4px)" },
    show: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
    },
  },
  right: {
    hidden: { opacity: 0, x: 48, filter: "blur(4px)" },
    show: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
    },
  },
};

function GlassShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/70 p-5 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.28)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0c1122]/75 dark:shadow-[0_24px_60px_-20px_rgba(16,185,129,0.22)]">
      <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-emerald-400/15 blur-3xl dark:bg-emerald-400/20" />
      <div className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-cyan-400/10 blur-2xl dark:bg-cyan-400/15" />
      <div className="relative">{children}</div>
    </div>
  );
}

function ScoreVisual() {
  return (
    <GlassShell>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
          Score Entry
        </span>
        <span className="rounded-full border border-slate-200/80 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-500 dark:border-white/10 dark:text-slate-400">
          Advanced
        </span>
      </div>
      <div className="mb-3 rounded-2xl border border-slate-200/70 bg-slate-50/80 px-4 py-3 dark:border-white/[0.07] dark:bg-white/[0.04]">
        <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          Total / 720
        </p>
        <p className="text-3xl font-black tabular-nums text-slate-900 dark:text-white">612</p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Bio", value: "340" },
          { label: "Chem", value: "148" },
          { label: "Phy", value: "124" },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200/60 bg-white/60 px-2.5 py-2.5 text-center dark:border-white/[0.06] dark:bg-white/[0.03]"
          >
            <p className="text-[9px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
              {label}
            </p>
            <p className="mt-0.5 text-sm font-bold tabular-nums text-slate-800 dark:text-slate-100">
              {value}
            </p>
          </div>
        ))}
      </div>
    </GlassShell>
  );
}

function AirVisual() {
  return (
    <GlassShell>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
          Model Output
        </span>
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
      </div>
      <div className="mb-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.08] p-4 dark:border-emerald-500/25 dark:bg-emerald-500/10">
        <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-emerald-600/80 dark:text-emerald-400/70">
          Predicted AIR
        </p>
        <p className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-4xl font-black tabular-nums text-transparent dark:from-emerald-400 dark:to-cyan-400">
          #4,820
        </p>
      </div>
      <div>
        <div className="mb-1.5 flex justify-between text-[10px] font-medium text-slate-400 dark:text-slate-500">
          <span>Variance band</span>
          <span className="tabular-nums">± 310</span>
        </div>
        <div className="relative h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
          <div className="absolute inset-y-0 left-[28%] right-[22%] rounded-full bg-gradient-to-r from-emerald-400/70 via-cyan-400/80 to-emerald-400/70" />
        </div>
      </div>
    </GlassShell>
  );
}

function CollegesVisual() {
  return (
    <GlassShell>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
          Matched Colleges
        </span>
        <span className="text-[9px] font-bold uppercase tracking-wide text-cyan-600 dark:text-cyan-400">
          AIQ · State
        </span>
      </div>
      <div className="space-y-2">
        {[
          { name: "AIIMS Delhi", tier: "Target", tone: "sky" },
          { name: "JIPMER Puducherry", tier: "Safe", tone: "emerald" },
          { name: "KMC Manipal", tier: "Dream", tone: "rose" },
        ].map(({ name, tier, tone }) => (
          <div
            key={name}
            className="flex items-center justify-between rounded-xl border border-slate-200/60 bg-white/55 px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.03]"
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
              {tier}
            </span>
          </div>
        ))}
      </div>
    </GlassShell>
  );
}

function StepVisual({ kind }: { kind: "score" | "air" | "colleges" }) {
  if (kind === "score") return <ScoreVisual />;
  if (kind === "air") return <AirVisual />;
  return <CollegesVisual />;
}

export default function HowItWorksZigZag() {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      {steps.map(({ step, icon: Icon, title, body, visual }, index) => {
        const textLeft = index % 2 === 0;
        const textVariants = textLeft ? slide.left : slide.right;
        const visualVariants = textLeft ? slide.right : slide.left;

        return (
          <div
            key={step}
            className="grid items-center gap-10 md:grid-cols-2 md:gap-14"
          >
            <motion.div
              className={textLeft ? "md:order-1" : "md:order-2"}
              variants={textVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.35 }}
            >
              <div className="flex items-center gap-4 mb-5">
                <span className="text-5xl font-black tabular-nums leading-none gradient-text-em-cyan">
                  {step}
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
                  <Icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" strokeWidth={1.6} />
                </div>
              </div>
              <h3 className="mb-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[1.7rem]">
                {title}
              </h3>
              <p className="max-w-md text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">
                {body}
              </p>
            </motion.div>

            <motion.div
              className={textLeft ? "md:order-2" : "md:order-1"}
              variants={visualVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <StepVisual kind={visual} />
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
