"use client";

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
  icon: PathwayIcon;
  title: string;
  body: string;
  color: "emerald" | "cyan" | "violet" | "amber";
}

const QUOTAS: QuotaItem[] = [
  {
    icon: Landmark,
    title: "KEA State Quota",
    body: "Karnataka domicile seats filled by the Karnataka Examinations Authority under state government and private college agreements.",
    color: "emerald",
  },
  {
    icon: Building2,
    title: "MCC Deemed & AIQ",
    body: "All India Quota seats in government colleges and 100% of Deemed University seats, counselled centrally by the Medical Counselling Committee.",
    color: "cyan",
  },
  {
    icon: Wallet,
    title: "Management Quota",
    body: "Institution-level seats in private and deemed colleges, admitted directly by the college management within NMC fee guidelines.",
    color: "violet",
  },
  {
    icon: Globe2,
    title: "NRI Seats",
    body: "Reserved seats for NRI candidates and their sponsored dependents, typically carrying a separate — often higher — fee structure.",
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
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {QUOTAS.map(({ icon: Icon, title, body, color }) => (
        <SpotlightCard key={title} className="p-6">
          <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl border ${ICON_BADGE_COLOR[color]}`}>
            <Icon className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white leading-snug">{title}</h3>
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{body}</p>
        </SpotlightCard>
      ))}
    </div>
  );
}
