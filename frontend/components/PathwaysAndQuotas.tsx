"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Stethoscope, HeartPulse, GraduationCap, Landmark, Building2, Wallet, Globe2 } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

// ---------------------------------------------------------------------------
// Data — Pathways ("Guidance Streams")
// ---------------------------------------------------------------------------

type PathwayIcon = typeof Stethoscope;

interface PathwayItem {
  icon: PathwayIcon;
  title: string;
  body: string;
  color: "emerald" | "cyan" | "violet";
}

const PATHWAYS: PathwayItem[] = [
  {
    icon: Stethoscope,
    title: "MBBS",
    body: "End-to-end guidance for MBBS admissions across Government, Deemed, and Private medical colleges — AIQ, State Quota, and Management/NRI seats.",
    color: "emerald",
  },
  {
    icon: HeartPulse,
    title: "BDS / BAMS",
    body: "Dedicated counselling for Dental (BDS) and AYUSH (BAMS/BHMS/BNYS) admissions, including state-quota eligibility and deemed university options.",
    color: "cyan",
  },
  {
    icon: GraduationCap,
    title: "PG (MD/MS) & Allied Health",
    body: "Strategic seat planning for postgraduate MD/MS specialisations plus Allied Health and Nursing programmes across NMC-recognised institutions.",
    color: "violet",
  },
];

// ---------------------------------------------------------------------------
// Data — Quotas ("Seat Types")
// ---------------------------------------------------------------------------

interface QuotaItem {
  id: string;
  tab: string;
  icon: PathwayIcon;
  title: string;
  body: string;
  points: string[];
  color: "emerald" | "cyan" | "violet" | "amber";
}

const QUOTAS: QuotaItem[] = [
  {
    id: "kea",
    tab: "KEA State",
    icon: Landmark,
    title: "KEA State Quota",
    body: "Karnataka domicile seats filled by the Karnataka Examinations Authority under state government and private college agreements.",
    points: [
      "Requires Karnataka domicile / local eligibility documents",
      "Covers government and private college state-quota seats",
      "Rounds run independently of MCC timelines",
    ],
    color: "emerald",
  },
  {
    id: "mcc",
    tab: "MCC",
    icon: Building2,
    title: "MCC Deemed & AIQ",
    body: "All India Quota seats in government colleges and 100% of Deemed University seats, counselled centrally by the Medical Counselling Committee.",
    points: [
      "15% AIQ in government colleges + 100% Deemed seats",
      "Centralised choice filling on the MCC portal",
      "Includes AIIMS, JIPMER, and central institutions",
    ],
    color: "cyan",
  },
  {
    id: "management",
    tab: "Management",
    icon: Wallet,
    title: "Management Quota",
    body: "Institution-level seats in private and deemed colleges, admitted directly by the college management within NMC fee guidelines.",
    points: [
      "College-level allotment within NMC fee caps",
      "Useful when AIQ / state rank is borderline",
      "Requires verified fee transparency before locking",
    ],
    color: "violet",
  },
  {
    id: "nri",
    tab: "NRI",
    icon: Globe2,
    title: "NRI Seats",
    body: "Reserved seats for NRI candidates and their sponsored dependents, typically carrying a separate — often higher — fee structure.",
    points: [
      "NRI / OCI / sponsored-dependent documentation required",
      "Separate fee slab, often USD-denominated",
      "Limited seats — early paperwork is decisive",
    ],
    color: "amber",
  },
];

const ICON_BADGE_COLOR: Record<PathwayItem["color"] | QuotaItem["color"], string> = {
  emerald: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  cyan:    "border-cyan-500/20    bg-cyan-500/10    text-cyan-600 dark:text-cyan-400",
  violet:  "border-violet-500/20  bg-violet-500/10  text-violet-600 dark:text-violet-400",
  amber:   "border-amber-500/20   bg-amber-500/10   text-amber-600 dark:text-amber-400",
};

// ---------------------------------------------------------------------------
// Pathways grid
// ---------------------------------------------------------------------------

export function PathwaysGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-3">
      {PATHWAYS.map(({ icon: Icon, title, body, color }) => (
        <SpotlightCard key={title} className="p-8">
          <div className={`mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${ICON_BADGE_COLOR[color]}`}>
            <Icon className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{body}</p>
        </SpotlightCard>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Quotas grid
// ---------------------------------------------------------------------------

export function QuotasGrid() {
  const [activeId, setActiveId] = useState(QUOTAS[0].id);
  const active = QUOTAS.find((q) => q.id === activeId) ?? QUOTAS[0];
  const Icon = active.icon;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white/70 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none">
      <div className="flex gap-1 overflow-x-auto border-b border-slate-200/80 p-2 dark:border-white/[0.07]">
        {QUOTAS.map((quota) => {
          const isActive = quota.id === activeId;
          return (
            <button
              key={quota.id}
              type="button"
              onClick={() => setActiveId(quota.id)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="quotaTabPill"
                  className="absolute inset-0 rounded-full bg-emerald-500/15 dark:bg-emerald-500/20"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{quota.tab}</span>
            </button>
          );
        })}
      </div>

      <div className="relative min-h-[220px] p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-start gap-8 lg:grid-cols-[auto_1fr]"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${ICON_BADGE_COLOR[active.color]}`}
            >
              <Icon className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                {active.title}
              </h3>
              <p className="mb-5 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {active.body}
              </p>
              <ul className="grid gap-2 sm:grid-cols-3">
                {active.points.map((point) => (
                  <li
                    key={point}
                    className="rounded-xl border border-slate-200/70 bg-white/60 px-3.5 py-3 text-xs leading-relaxed text-slate-600 dark:border-white/[0.07] dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
