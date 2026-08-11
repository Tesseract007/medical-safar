"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Download, LogOut, Bookmark, TrendingUp, Lock, Repeat, MessageCircle, Sparkles, Info, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signIn, signOut } from "next-auth/react";
import OnboardingModal from "@/components/OnboardingModal";
import PremiumThemeToggle from "@/components/landing/PremiumThemeToggle";
import ChoiceCanvas, { ShortlistCollege } from "@/components/ChoiceCanvas";
import TrendChart, { generateMockTrend } from "@/components/TrendChart";
import CipherBadge from "@/components/CipherBadge";
import AICounselorTerminal from "@/components/AICounselorTerminal";
import TransparencyReport from "@/components/TransparencyReport";
import TieBreakerViz from "@/components/TieBreakerViz";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface PredictResponse {
  // Fields returned by the deterministic /official-rank-2026 endpoint
  predicted_rank: number;
  target_year: number;
  input_mode: "score" | "rank";
  // Derived client-side
  score: number;
}

interface College {
  _id: string;
  name: string;
  state: string;
  type: string;
  fees: number;
}

interface CutoffRecord {
  _id: string;
  collegeId: College;
  year: number;
  category: string;
  quota: string;
  round: number;
  closingRank: number;
}

type ChancesLabel = "Dream" | "Target" | "Safe";

const CATEGORIES = ["All", "General", "OBC", "SC", "ST"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

// Advanced filter types
type InstituteTypeFilter = "All" | "AIIMS" | "JIPMER" | "Government" | "Private";
type StateFilter = "All India" | "My State";
type FeeBracketFilter = "Any" | "<1L" | "<5L" | "Premium";

const INSTITUTE_TYPES: InstituteTypeFilter[] = ["All", "AIIMS", "JIPMER", "Government", "Private"];
const FEE_BRACKETS: { label: string; value: FeeBracketFilter }[] = [
  { label: "Any", value: "Any" },
  { label: "< ₹1L/yr", value: "<1L" },
  { label: "< ₹5L/yr", value: "<5L" },
  { label: "Premium", value: "Premium" },
];

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.09, duration: 0.38, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getRankLabel(rank: number): string {
  if (rank <= 50) return "Elite territory — AIIMS & top institutes";
  if (rank <= 200) return "Premier government medical colleges";
  if (rank <= 1_000) return "Strong All-India Quota prospects";
  if (rank <= 10_000) return "Competitive state quota options";
  if (rank <= 50_000) return "Private college & deemed university range";
  return "State quota & private college options";
}

/** Returns the display rank and provenance label for a deterministic
 *  2026 result. There is no variance/estimation anymore — every score or
 *  rank resolves to a single fixed value straight from the official
 *  dataset lookup, so the subtext simply states how it was resolved. */
function getRankRange(
  inputMode: "score" | "rank",
  predictedRank: number
): { display: string; range: string } {
  return {
    display: `#${formatRank(predictedRank)}`,
    range:
      inputMode === "rank"
        ? "Self-declared official rank"
        : "Matched via Official 2026 NTA Score-to-Rank dataset",
  };
}

function formatRank(rank: number): string {
  return rank.toLocaleString("en-IN");
}

function formatFees(fees: number): string {
  if (fees >= 100_000) return `₹${(fees / 100_000).toFixed(1)}L/yr`;
  return `₹${fees.toLocaleString("en-IN")}/yr`;
}

function getChances(closingRank: number, predictedRank: number): ChancesLabel {
  const diff = closingRank - predictedRank;
  if (diff < 0) return "Dream";
  if (diff <= 500) return "Target";
  return "Safe";
}

// Strictly enforced palette per spec
const chancesMeta: Record<
  ChancesLabel,
  { classes: string; inlineStyle: React.CSSProperties }
> = {
  Dream: {
    classes: "text-rose-500 bg-rose-500/10",
    inlineStyle: {
      color: "#f43f5e",
      backgroundColor: "rgba(244,63,94,0.10)",
      borderRadius: "9999px",
      padding: "2px 10px",
      fontWeight: 600,
      fontSize: "12px",
    },
  },
  Target: {
    classes: "text-sky-500 bg-sky-500/10",
    inlineStyle: {
      color: "#0ea5e9",
      backgroundColor: "rgba(14,165,233,0.10)",
      borderRadius: "9999px",
      padding: "2px 10px",
      fontWeight: 600,
      fontSize: "12px",
    },
  },
  Safe: {
    classes: "text-emerald-500 bg-emerald-500/10",
    inlineStyle: {
      color: "#10b981",
      backgroundColor: "rgba(16,185,129,0.10)",
      borderRadius: "9999px",
      padding: "2px 10px",
      fontWeight: 600,
      fontSize: "12px",
    },
  },
};

const typeColors: Record<string, string> = {
  Government:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800",
  Private:
    "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400 border-amber-200 dark:border-amber-800",
  Deemed:
    "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-400 border-violet-200 dark:border-violet-800",
};

// ---------------------------------------------------------------------------
// PDF helpers
// ---------------------------------------------------------------------------

async function svgToPng(svgPath: string, w: number, h: number): Promise<string> {
  const svgText = await fetch(svgPath).then((r) => r.text());
  const blob = new Blob([svgText], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  return new Promise((resolve) => {
    const img = new window.Image(w * 2, h * 2);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = w * 2;
      canvas.height = h * 2;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, w * 2, h * 2);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/png"));
    };
    img.src = url;
  });
}

async function generatePDF(
  rankCardEl: HTMLElement,
  outlookEl: HTMLElement,
  collegesEl: HTMLElement,
  predictedRank: number,
  score: number
) {
  const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
    import("jspdf"),
    import("html2canvas-pro"),
  ]);

  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const margin = 14;
  const contentW = pageW - margin * 2;
  let cursorY = margin;

  // ── Header bar ──────────────────────────────────────────────────────────
  pdf.setFillColor(15, 23, 42); // slate-950
  pdf.rect(0, 0, pageW, 24, "F");

  // Logo image in header
  try {
    const logoPng = await svgToPng("/assets/medicalsafar-logo-stacked-dark.svg", 110, 24);
    pdf.addImage(logoPng, "PNG", margin, 0, 55, 12);
  } catch {
    // fallback text logo
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.setTextColor(255, 255, 255);
    pdf.text("Medical Safar", margin, 14);
  }

  // Report title
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.setTextColor(255, 255, 255);
  pdf.text("Medical Safar — Prediction Report", pageW / 2, 14, { align: "center" });

  // Date
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7.5);
  pdf.setTextColor(148, 163, 184); // slate-400
  const dateStr = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  pdf.text(`Generated: ${dateStr}`, pageW - margin, 14, { align: "right" });

  cursorY = 32;

  // ── Summary ──────────────────────────────────────────────────────────────
  pdf.setTextColor(60, 60, 60);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8.5);
  pdf.text(
    `Score: ${score} / 720   |   Official 2026 Rank Bracket: #${formatRank(predictedRank)}`,
    margin,
    cursorY
  );
  cursorY += 9;

  // ── Section capture helper ───────────────────────────────────────────────
  async function addSection(el: HTMLElement, label: string) {
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8);
    pdf.setTextColor(16, 185, 129); // emerald-500
    pdf.text(label.toUpperCase(), margin, cursorY);
    cursorY += 3.5;

    pdf.setDrawColor(229, 231, 235);
    pdf.line(margin, cursorY, pageW - margin, cursorY);
    cursorY += 4;

    const canvas = await html2canvas(el, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
    });

    const imgData = canvas.toDataURL("image/png");
    const ratio = canvas.height / canvas.width;
    const imgH = contentW * ratio;

    if (cursorY + imgH > pageH - margin) {
      pdf.addPage();
      cursorY = margin;
    }

    pdf.addImage(imgData, "PNG", margin, cursorY, contentW, imgH);
    cursorY += imgH + 9;
  }

  await addSection(rankCardEl, "Official 2026 Rank");
  await addSection(outlookEl, "Counseling Outlook");
  await addSection(collegesEl, "Recommended Colleges");

  // ── Footer on every page ─────────────────────────────────────────────────
  const totalPages = (
    pdf.internal as any as { getNumberOfPages: () => number }
  ).getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(6.5);
    pdf.setTextColor(160, 160, 160);
    pdf.text(
      "© 2026 Medical Safar — Strategic Admissions Intelligence.",
      margin,
      pageH - 6
    );
    pdf.text(`Page ${i} of ${totalPages}`, pageW - margin, pageH - 6, {
      align: "right",
    });
  }

  pdf.save(`MedicalSafar-Report-Rank${predictedRank}.pdf`);
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
    </svg>
  );
}

/** Cinematic button-loading indicator for the predict trigger. */
function PredictingLoader() {
  return (
    <span className="flex items-center gap-3">
      <svg className="h-5 w-5 animate-spin shrink-0 text-slate-900" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" strokeDasharray="28 56" strokeLinecap="round" />
      </svg>
      <span className="font-bold text-slate-900 tracking-tight">Computing rank via ML model…</span>
    </span>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.04] shadow-sm dark:shadow-none p-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500 mb-1">
        {label}
      </p>
      <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">{value}</p>
      {sub && <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">{sub}</p>}
    </div>
  );
}

function CollegeRow({
  cutoff,
  predictedRank,
  isShortlisted,
  onToggleShortlist,
  isToggling,
  isExpanded,
  onToggleExpand,
  coachMark,
}: {
  cutoff: CutoffRecord;
  predictedRank: number;
  isShortlisted: boolean;
  onToggleShortlist: (collegeId: string) => void;
  isToggling: boolean;
  isExpanded: boolean;
  onToggleExpand: () => void;
  coachMark?: "wishlist" | "trend" | null;
}) {
  const college = cutoff.collegeId;
  const typeBadge =
    typeColors[college?.type] ??
    "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700";
  const chances = getChances(cutoff.closingRank, predictedRank);
  const { classes: chancesClasses, inlineStyle: chancesStyle } = chancesMeta[chances];
  const trendData = generateMockTrend(college?.name ?? "", cutoff.closingRank);

  return (
    <>
      <tr className={`border-b border-slate-100 dark:border-slate-800 transition-colors duration-100 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/20 cursor-default ${isExpanded ? "bg-emerald-50/20 dark:bg-emerald-950/10" : ""}`}>
        {/* Bookmark */}
        <td className="py-3.5 pl-3 pr-1 w-8 relative">
          <AnimatePresence>
            {coachMark === "wishlist" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
              >
                {/* Glow ring */}
                <motion.span
                  animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute h-9 w-9 rounded-xl border-2 border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.6)]"
                />
                {/* Tooltip */}
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-emerald-500/25 bg-emerald-500/10 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 shadow-sm"
                >
                  Tap to save to Wishlist
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 border-b border-r border-emerald-500/20 bg-emerald-500/10" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => onToggleShortlist(college?._id)}
            disabled={isToggling}
            title={isShortlisted ? "Remove from shortlist" : "Add to shortlist"}
            className="h-7 w-7 flex items-center justify-center rounded-lg transition-all hover:scale-110 disabled:opacity-40"
          >
            <Bookmark
              className={`h-4 w-4 transition-colors ${
                isShortlisted
                  ? "fill-emerald-500 text-emerald-500"
                  : "text-slate-300 dark:text-slate-700 hover:text-emerald-400"
              }`}
            />
          </button>
        </td>

        {/* College name */}
        <td className="py-3.5 pl-1 pr-4">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-50 leading-snug">
            {college?.name ?? "—"}
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{college?.state ?? "—"}</p>
        </td>

        {/* Type */}
        <td className="py-3.5 px-4 hidden sm:table-cell">
          <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${typeBadge}`}>
            {college?.type ?? "—"}
          </span>
        </td>

        {/* Category · Quota */}
        <td className="py-3.5 px-4 hidden md:table-cell text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
          {cutoff.category} · {cutoff.quota}
        </td>

        {/* Closing rank */}
        <td className="py-3.5 px-4 text-right">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-50 tabular-nums">
            {formatRank(cutoff.closingRank)}
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500">closing rank</p>
        </td>

        {/* Fees */}
        <td className="py-3.5 px-4 text-right hidden sm:table-cell">
          <p className="text-xs text-slate-500 dark:text-slate-400">{formatFees(college?.fees ?? 0)}</p>
        </td>

        {/* Chances */}
        <td className="py-3.5 px-3 text-right">
          <span className={`inline-block ${chancesClasses}`} style={chancesStyle}>
            {chances}
          </span>
        </td>

        {/* Trend toggle */}
        <td className="py-3.5 pr-3 pl-1 text-right relative">
          <AnimatePresence>
            {coachMark === "trend" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 flex items-center justify-end pr-1 pointer-events-none z-10"
              >
                <span className="relative">
                  <motion.span
                    animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-lg border-2 border-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.6)]"
                  />
                  {/* Tooltip */}
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -top-9 right-0 whitespace-nowrap rounded-lg border border-cyan-500/25 bg-cyan-500/10 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold text-cyan-600 dark:text-cyan-400 shadow-sm"
                  >
                    View historical cutoff trends
                    <span className="absolute -bottom-1 right-2 h-2 w-2 rotate-45 border-b border-r border-cyan-500/20 bg-cyan-500/10" />
                  </motion.div>
                  <span className="h-7 w-7 block" />
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={onToggleExpand}
            title="View cutoff trend"
            className={`h-7 w-7 flex items-center justify-center rounded-lg transition-all hover:scale-110 ml-auto ${
              isExpanded
                ? "bg-emerald-500/15 text-emerald-500"
                : "text-slate-300 dark:text-slate-700 hover:text-emerald-400 hover:bg-emerald-500/10"
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
          </button>
        </td>
      </tr>

      {/* Accordion expansion — TrendChart */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <tr key={`trend-${cutoff._id}`}>
            <td colSpan={8} className="p-0">
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
                className="overflow-hidden"
              >
                <div className="px-4 py-4 bg-slate-100/80 dark:bg-slate-900/60 border-b border-slate-100 dark:border-slate-800">
                  <TrendChart
                    collegeName={college?.name ?? "College"}
                    data={trendData}
                    predictedRank={predictedRank}
                  />
                </div>
              </motion.div>
            </td>
          </tr>
        )}
      </AnimatePresence>
    </>
  );
}

function CollegesEmptyState({ filtered }: { filtered: boolean }) {
  return (
    <div className="relative rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 py-20 flex flex-col items-center gap-3 text-center overflow-hidden">
      {/* Watermark — SVG icon at 5% opacity */}
      <Image
        src="/assets/medicalsafar-icon.svg"
        alt=""
        aria-hidden="true"
        width={192}
        height={192}
        className="absolute inset-0 m-auto w-48 h-48 select-none pointer-events-none"
        style={{ opacity: 0.05 }}
      />
      <div className="relative h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
        <svg
          className="h-5 w-5 text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
          />
        </svg>
      </div>
      <p className="relative text-sm font-medium text-slate-500 dark:text-slate-400">
        {filtered
          ? "No colleges match this category filter"
          : "No colleges found for this rank range"}
      </p>
      <p className="relative text-xs text-slate-400 dark:text-slate-500 max-w-xs">
        {filtered
          ? "Try selecting a different category from the dropdown above."
          : "Seed the database or try a different score."}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Navbar
// ---------------------------------------------------------------------------

function NavbarAuth() {
  const { data: session, status } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  // Loading state — keep the shimmer while NextAuth resolves
  if (status === "loading") {
    return (
      <div className="flex items-center gap-2.5">
        <div className="h-8 w-8 rounded-full animate-pulse bg-slate-200 dark:bg-slate-700" />
        <div className="hidden sm:flex flex-col gap-1">
          <div className="h-2 w-20 rounded animate-pulse bg-slate-200 dark:bg-slate-700" />
          <div className="h-1.5 w-12 rounded animate-pulse bg-slate-200/80 dark:bg-slate-700/60" />
        </div>
      </div>
    );
  }

  // Unauthenticated — premium sign-in button
  if (status === "unauthenticated") {
    return (
      <button
        onClick={() => signIn("google")}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:-translate-y-0.5"
      >
        {/* Google G mark */}
        <svg width="14" height="14" viewBox="0 0 18 18" aria-hidden="true" className="shrink-0">
          <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
          <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
          <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
          <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
        </svg>
        Sign in with Google
      </button>
    );
  }

  // Authenticated — avatar + dropdown
  const user = session?.user;
  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()
    : "U";

  return (
    <div className="relative">
      <button
        onClick={() => setMenuOpen((o) => !o)}
        className="flex items-center gap-2.5 rounded-lg px-2 py-1 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
        aria-label="Account menu"
      >
        {/* Avatar */}
        {user?.image ? (
          <Image
            src={user.image}
            alt={user.name ?? "User"}
            referrerPolicy="no-referrer"
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-cover ring-2 ring-emerald-500/30"
          />
        ) : (
          <span className="h-8 w-8 rounded-full bg-emerald-600 flex items-center justify-center text-xs font-bold text-white ring-2 ring-emerald-500/30">
            {initials}
          </span>
        )}
        <div className="hidden sm:flex flex-col text-left">
          <span className="text-xs font-semibold text-slate-900 dark:text-slate-50 leading-none">
            {user?.name ?? "Signed in"}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-none mt-0.5 truncate max-w-[120px]">
            {user?.email ?? ""}
          </span>
        </div>
        <svg className="h-3 w-3 text-slate-400 ml-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown menu */}
      {menuOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
          <div className="absolute right-0 top-full mt-2 z-20 w-48 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-50 truncate">
                {user?.name}
              </p>
              <p className="text-[10px] text-slate-400 truncate mt-0.5">{user?.email}</p>
            </div>

            {/* Switch Account */}
            <button
              onClick={() => {
                setMenuOpen(false);
                signIn("google", { callbackUrl: "/dashboard" }, { prompt: "select_account" });
              }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <Repeat className="h-3.5 w-3.5 shrink-0" />
              Switch Account
            </button>

            {/* Divider — separates account actions from destructive sign-out */}
            <div className="border-t border-slate-100 dark:border-slate-800" />

            <button
              onClick={() => { setMenuOpen(false); signOut({ callbackUrl: "/" }); }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function Navbar() {
  // Read tier + role directly from the extended NextAuth session
  const { data: session } = useSession();
  const isWhiteCoat = session?.user?.tier === "White Coat";
  const isAdmin = session?.user?.role === "admin";

  return (
    <header
      className="sticky top-0 z-20 backdrop-blur-2xl transition-colors duration-300"
      style={{
        background:
          "color-mix(in srgb, var(--background) 82%, transparent)",
        borderBottom:
          "1px solid color-mix(in srgb, var(--border) 100%, transparent)",
        boxShadow:
          "0 1px 0 0 color-mix(in srgb, var(--accent-emerald) 8%, transparent), 0 4px 20px -4px color-mix(in srgb, var(--background) 60%, transparent)",
        willChange: "transform",
        transform: "translateZ(0)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-5xl w-full items-center justify-between px-4 md:px-8">
        {/* Left side: back button + logo + optional White Coat badge */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label="Back to home"
            className="flex items-center justify-center w-10 h-10 mr-4 rounded-full bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 hover:bg-white/10 hover:scale-105 active:scale-95 transition-all text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <Link href="/" className="flex-shrink-0">
            <Image
              src="/assets/medicalsafar-logo-light.svg"
              alt="Medical Safar"
              width={189}
              height={36}
              className="h-9 w-auto hidden dark:block"
            />
            <Image
              src="/assets/medicalsafar-logo-dark.svg"
              alt="Medical Safar"
              width={189}
              height={36}
              className="h-9 w-auto block dark:hidden"
            />
          </Link>

          {/* Tier badge — shown only for White Coat members */}
          {isWhiteCoat && (
            <CipherBadge className="scale-90 origin-left pointer-events-none" />
          )}
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-3">
          {/* Admin CRM — hidden on small screens to prevent overflow */}
          {isAdmin && (
            <Link
              href="/admin/leads"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-500 hover:bg-amber-500/20 hover:border-amber-400/50 transition-colors"
            >
              Admin CRM
            </Link>
          )}
          <PremiumThemeToggle />
          <NavbarAuth />
          {/* Dashboard pill — hidden below md to prevent overflow on small screens */}
          <span className="hidden md:inline-flex rounded-full border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            Dashboard
          </span>
        </div>
      </div>
    </header>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function DashboardPage() {
  const { data: session, status: sessionStatus, update: updateSession } = useSession();

  const [score, setScore] = useState<string>("");
  const [result, setResult] = useState<PredictResponse | null>(null);
  const [colleges, setColleges] = useState<CutoffRecord[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");
  const [loading, setLoading] = useState(false);
  const [collegesLoading, setCollegesLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [collegesError, setCollegesError] = useState<string | null>(null);

  // Onboarding modal state
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Shortlist / choice-canvas state
  const [shortlist, setShortlist] = useState<ShortlistCollege[]>([]);
  const [shortlistToggling, setShortlistToggling] = useState<string | null>(null);

  // Backend bearer token — fetched from the Next.js server-side token endpoint
  const [bearerToken, setBearerToken] = useState<string | null>(null);

  // Advanced filter state
  const [instituteTypeFilter, setInstituteTypeFilter] = useState<InstituteTypeFilter>("All");
  const [stateFilter, setStateFilter] = useState<StateFilter>("All India");
  const [feeBracketFilter, setFeeBracketFilter] = useState<FeeBracketFilter>("Any");

  // Trend accordion: stores the cutoff record _id that is currently expanded
  const [expandedTrendId, setExpandedTrendId] = useState<string | null>(null);

  // Coach-mark onboarding sequence
  type CoachPhase = "wishlist" | "trend" | null;
  const [coachPhase, setCoachPhase] = useState<CoachPhase>(null);

  // Advanced mode — exact subject score inputs
  const [isAdvancedMode, setIsAdvancedMode] = useState(false);
  const [biologyScoreInput, setBiologyScoreInput] = useState<string>("");
  const [impossibleScoreInfo, setImpossibleScoreInfo] = useState<{ original: number; fallback: number } | null>(null);
  const [chemistryScoreInput, setChemistryScoreInput] = useState<string>("");
  const [physicsScoreInput, setPhysicsScoreInput] = useState<string>("");

  // Input mode — "score" resolves via the official 2026 dataset lookup,
  // "rank" is a direct pass-through for users who already know their rank.
  const [inputMode, setInputMode] = useState<"score" | "rank">("score");
  const [rankInput, setRankInput] = useState<string>("");

  // User tier / paywall
  const [userTier, setUserTier] = useState<"Free" | "White Coat">("Free");
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  // Refs for PDF capture + scroll target
  const rankCardRef = useRef<HTMLDivElement>(null);
  const outlookRef = useRef<HTMLDivElement>(null);
  const collegesTableRef = useRef<HTMLDivElement>(null);

  /** Smoothly scrolls to the rank card after a prediction, aborting
   *  instantly if the user touches the scroll wheel or swipes. */
  function scrollToResults() {
    const target = rankCardRef.current;
    if (!target) return;

    const targetY = target.getBoundingClientRect().top + window.scrollY - 80; // 80px nav offset
    const startY = window.scrollY;
    const distance = targetY - startY;
    if (Math.abs(distance) < 10) return; // already in view

    const duration = Math.min(600, Math.max(300, Math.abs(distance) * 0.4));
    let startTime: number | null = null;
    let aborted = false;

    const abort = () => { aborted = true; };
    const ABORT_EVENTS = ["wheel", "touchmove", "pointerdown"] as const;
    ABORT_EVENTS.forEach((ev) => window.addEventListener(ev, abort, { passive: true, once: true }));

    function easeInOutCubic(t: number) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(timestamp: number) {
      if (aborted) {
        ABORT_EVENTS.forEach((ev) => window.removeEventListener(ev, abort));
        return;
      }
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        ABORT_EVENTS.forEach((ev) => window.removeEventListener(ev, abort));
      }
    }

    requestAnimationFrame(step);
  }


  // Trigger coach-mark sequence once per browser session when colleges first appear
  useEffect(() => {
    if (!colleges.length || collegesLoading) return;
    try { if (sessionStorage.getItem("ms-coach-done")) return; } catch {}
    setCoachPhase("wishlist");
    const t1 = setTimeout(() => setCoachPhase("trend"), 3000);
    const t2 = setTimeout(() => {
      setCoachPhase(null);
      try { sessionStorage.setItem("ms-coach-done", "1"); } catch {}
    }, 6000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [colleges.length, collegesLoading]);

  // Fetch the HMAC bearer token first — profile and shortlist effects depend on it.
  // This runs once per session and refreshes every 14 minutes (token TTL is 15m).
  useEffect(() => {
    if (sessionStatus !== "authenticated") return;

    async function fetchToken() {
      try {
        const res = await fetch("/api/auth/token");
        if (res.ok) {
          const data = await res.json();
          setBearerToken(data.token ?? null);
        }
      } catch {
        // Non-fatal
      }
    }

    fetchToken();
    const interval = setInterval(fetchToken, 14 * 60 * 1000);
    return () => clearInterval(interval);
  }, [sessionStatus]);

  // Check if the authenticated user has completed onboarding.
  // Depends on bearerToken so it never fires before the token is ready — avoids 401s.
  useEffect(() => {
    if (sessionStatus !== "authenticated" || !session?.user?.email || !bearerToken) return;

    const email = encodeURIComponent(session.user.email);
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/profile?email=${email}`, {
      headers: { Authorization: `Bearer ${bearerToken}` },
    })
      .then(async (res) => {
        if (res.status === 404) { setShowOnboarding(true); return; }
        if (!res.ok) return;
        const data = await res.json();
        if (!data.isProfileComplete) setShowOnboarding(true);
        if (data.tier === "White Coat") setUserTier("White Coat");
      })
      .catch(() => {});
  }, [session, sessionStatus, bearerToken]); // eslint-disable-line react-hooks/exhaustive-deps

  // Load the user's shortlist.
  // Also depends on bearerToken to prevent racing the token fetch.
  useEffect(() => {
    if (sessionStatus !== "authenticated" || !session?.user?.email || !bearerToken) return;

    const email = encodeURIComponent(session.user.email);
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/shortlist?email=${email}`, {
      headers: { Authorization: `Bearer ${bearerToken}` },
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data: ShortlistCollege[]) => setShortlist(data))
      .catch(() => {});
  }, [session, sessionStatus, bearerToken]); // eslint-disable-line react-hooks/exhaustive-deps

  // Helper: build Authorization header if token is available
  function authHeaders(): Record<string, string> {
    return bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {};
  }

  // Toggle a college in the user's shortlist
  async function handleShortlistToggle(collegeId: string) {
    if (!session?.user?.email || shortlistToggling) return;

    // Block the action if the auth token hasn't loaded yet — avoids silent 401s
    if (!bearerToken) {
      console.warn("Shortlist toggle: bearer token not yet available. Retrying after token loads.");
      return;
    }

    setShortlistToggling(collegeId);
    try {
      // Strip trailing slash to prevent double-slash 404s
      const base = (process.env.NEXT_PUBLIC_BACKEND_URL ?? "").replace(/\/$/, "");
      const res = await fetch(`${base}/api/user/shortlist/toggle`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${bearerToken}`,
        },
        body: JSON.stringify({ email: session.user.email, collegeId }),
      });
      if (res.ok) {
        const updated: ShortlistCollege[] = await res.json();
        setShortlist(updated);
      } else {
        console.error(`Shortlist toggle failed: ${res.status} ${res.statusText}`);
      }
    } catch (err) {
      console.error("Shortlist toggle error:", err);
    } finally {
      setShortlistToggling(null);
    }
  }

  // Razorpay checkout flow
  async function handleUpgrade() {
    if (checkoutLoading) return;

    // Unauthenticated — redirect to Google sign-in and return to the dashboard
    if (!session?.user) {
      signIn("google", { callbackUrl: "/dashboard" });
      return;
    }

    setCheckoutLoading(true);

    try {
      // 1. Load Razorpay checkout script dynamically
      await new Promise<void>((resolve, reject) => {
        if (document.getElementById("razorpay-script")) { resolve(); return; }
        const script = document.createElement("script");
        script.id = "razorpay-script";
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Failed to load Razorpay"));
        document.body.appendChild(script);
      });

      // 2. Create backend order
      const orderRes = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/payment/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ email: session.user.email }),
      });
      if (!orderRes.ok) throw new Error("Order creation failed");
      const { orderId, amount, currency, keyId } = await orderRes.json();

      // 3. Launch Razorpay modal
      await new Promise<void>((resolve, reject) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const rzp = new (window as any).Razorpay({
          key: keyId,
          amount,
          currency,
          order_id: orderId,
          name: "Medical Safar",
          description: "White Coat — Premium Counseling Plan",
          image: "/assets/medicalsafar-favicon.svg",
          prefill: {
            email: session.user?.email ?? "",
            name: session.user?.name ?? "",
          },
          theme: { color: "#10b981" },
          modal: { ondismiss: () => reject(new Error("Payment cancelled")) },
          handler: async (response: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) => {
            // 4. Verify signature
            const verifyRes = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/payment/verify`, {
              method: "POST",
              headers: { "Content-Type": "application/json", ...authHeaders() },
              body: JSON.stringify({ ...response, email: session.user?.email }),
            });
            if (!verifyRes.ok) { reject(new Error("Signature verification failed")); return; }
            const { tier } = await verifyRes.json();
            setUserTier(tier);
            // Force NextAuth to re-fetch the JWT so session.user.tier reflects
            // the upgrade globally (Navbar badge, middleware, server callbacks).
            await updateSession();
            resolve();
          },
        });
        rzp.open();
      });
    } catch (err) {
      // Payment cancelled or failed — silently ignore dismissal
      if (!(err instanceof Error && err.message === "Payment cancelled")) {
        console.error("Upgrade error:", err);
      }
    } finally {
      setCheckoutLoading(false);
    }
  }

  // Derive a Set of shortlisted college IDs for O(1) lookup in CollegeRow
  const shortlistIds = useMemo(
    () => new Set(shortlist.map((s) => s.collegeId._id)),
    [shortlist]
  );

  const numericScore = parseInt(score, 10);
  const isValidScore = !isNaN(numericScore) && numericScore >= 0 && numericScore <= 720;

  const numericRank = parseInt(rankInput, 10);
  const isValidRank = !isNaN(numericRank) && numericRank >= 1 && numericRank <= 2_500_000;

  const isValidInput = inputMode === "rank" ? isValidRank : isValidScore;

  const filteredColleges = useMemo(() => {
    return colleges.filter((c) => {
      const college = c.collegeId;

      // Category filter
      if (categoryFilter !== "All" && c.category !== categoryFilter) return false;

      // Institute type
      if (instituteTypeFilter !== "All") {
        const name = college?.name?.toUpperCase() ?? "";
        if (instituteTypeFilter === "AIIMS" && !name.includes("AIIMS")) return false;
        if (instituteTypeFilter === "JIPMER" && !name.includes("JIPMER")) return false;
        if (instituteTypeFilter === "Government" && college?.type !== "Government") return false;
        if (instituteTypeFilter === "Private" && college?.type !== "Private") return false;
      }

      // State filter — "My State" uses the user's onboarding homeState if available
      if (stateFilter === "My State") {
        // placeholder: filter is a no-op here until homeState is passed in
        // In a real integration: filter by college?.state === userHomeState
      }

      // Fee bracket
      const fees = college?.fees ?? 0;
      if (feeBracketFilter === "<1L" && fees >= 100_000) return false;
      if (feeBracketFilter === "<5L" && fees >= 500_000) return false;
      if (feeBracketFilter === "Premium" && fees < 500_000) return false;

      return true;
    });
  }, [colleges, categoryFilter, instituteTypeFilter, stateFilter, feeBracketFilter]);

  async function fetchColleges(rank: number) {
    setCollegesLoading(true);
    setCollegesError(null);
    setColleges([]);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/colleges?rank=${rank}`);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error ?? `Backend error: ${res.status}`);
      }
      setColleges(await res.json());
    } catch (err: unknown) {
      setCollegesError(
        err instanceof Error
          ? err.message
          : "Could not reach the backend. Make sure the Node.js server is running."
      );
    } finally {
      setCollegesLoading(false);
    }
  }

  async function handlePredict() {
    if (!isValidInput) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setColleges([]);
    setCollegesError(null);
    setCategoryFilter("All");
    setInstituteTypeFilter("All");
    setStateFilter("All India");
    setFeeBracketFilter("Any");
    setExpandedTrendId(null);
    setImpossibleScoreInfo(null);

    // ── Direct rank entry — a deterministic pass-through, no lookup needed.
    if (inputMode === "rank") {
      const data: PredictResponse = {
        predicted_rank: numericRank,
        target_year: 2026,
        input_mode: "rank",
        score: 0,
      };
      setResult(data);
      requestAnimationFrame(() => requestAnimationFrame(scrollToResults));
      try {
        await fetchColleges(data.predicted_rank);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Could not fetch recommended colleges.");
      } finally {
        setLoading(false);
      }
      return;
    }

    // ── Impossible score intercept ────────────────────────────────────────
    // Under NTA +4/-1 marking, certain integer scores cannot be achieved.
    // 718/719 were briefly awarded via grace marks in 2024 but later
    // revoked by the Supreme Court. Map these to the nearest valid score.
    const IMPOSSIBLE_MAP: Record<number, number> = {
      719: 720,
      718: 716,
      717: 716,
      714: 715,
      713: 712,
      709: 710,
    };

    let apiScore = numericScore;
    if (IMPOSSIBLE_MAP[numericScore] !== undefined) {
      const fallback = IMPOSSIBLE_MAP[numericScore];
      setImpossibleScoreInfo({ original: numericScore, fallback });
      apiScore = fallback;
    }

    try {
      const base = (process.env.NEXT_PUBLIC_PYTHON_API_URL ?? "").replace(/\/$/, "");
      const res = await fetch(`${base}/official-rank-2026`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          score:       apiScore,
          target_year: 2026,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.detail ?? `Rank lookup server error: ${res.status}`);
      }

      const raw = await res.json();

      const data: PredictResponse = {
        predicted_rank: raw.official_rank,
        target_year: raw.target_year,
        input_mode: "score",
        score: numericScore,   // preserve original user-entered score for display
      };

      setResult(data);
      // Defer scroll until React has committed the results DOM to the page
      requestAnimationFrame(() => requestAnimationFrame(scrollToResults));
      await fetchColleges(data.predicted_rank);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not reach the rank calculator. Make sure the API is running."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDownloadPDF() {
    if (!result || !rankCardRef.current || !outlookRef.current || !collegesTableRef.current)
      return;
    setPdfLoading(true);
    try {
      await generatePDF(
        rankCardRef.current,
        outlookRef.current,
        collegesTableRef.current,
        result.predicted_rank,
        result.score
      );
    } finally {
      setPdfLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handlePredict();
  }

  const isWorking = loading || collegesLoading;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] font-sans text-[var(--foreground)] transition-colors duration-300">
      {/* Onboarding modal — rendered via AnimatePresence for smooth exit */}
      <AnimatePresence>
        {showOnboarding && session?.user?.email && (
          <OnboardingModal
            key="onboarding"
            userEmail={session.user.email}
            userName={session.user.name ?? undefined}
            bearerToken={bearerToken}
            onComplete={() => setShowOnboarding(false)}
          />
        )}
      </AnimatePresence>

      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 md:px-8 py-12">
        {/* Page heading */}
        <div className="mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 mb-2">Official 2026 Results — Live</p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            Official 2026 Rank Calculator
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-lg">
            100% deterministic · Matched directly against the released 2026 NTA Score-to-Rank dataset · No estimation, no ML
          </p>
        </div>

        {/* ── Input card ─────────────────────────────────────────────── */}
        <div
          className="rounded-2xl p-[1px] mb-6"
          style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.35) 0%, rgba(6,182,212,0.15) 50%, rgba(124,58,237,0.2) 100%)" }}
        >
          <div className="rounded-2xl bg-white dark:bg-[#0c1122] p-6">

            {/* ── Score vs. Rank entry switch ── */}
            <div className="flex items-center justify-end gap-2 mb-4 -mt-1">
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                {inputMode === "score" ? "Already know your official rank?" : "Want to look it up from your score?"}
              </span>
              <button
                type="button"
                onClick={() => setInputMode(inputMode === "score" ? "rank" : "score")}
                className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 underline-offset-2 hover:underline transition-colors"
              >
                {inputMode === "score" ? "Enter rank directly →" : "← Look up by score"}
              </button>
            </div>

            {/* ── Direct rank entry ── */}
            <AnimatePresence initial={false}>
              {inputMode === "rank" && (
                <motion.div
                  key="rank-direct"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="pb-4">
                    <label htmlFor="rank-input" className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500 mb-3">
                      Your Official 2026 All-India Rank
                    </label>
                    <div className="relative group/input">
                      <div className="absolute inset-0 rounded-xl bg-emerald-500/20 opacity-0 blur-md transition-opacity duration-300 group-focus-within/input:opacity-100 pointer-events-none" />
                      <input
                        id="rank-input"
                        type="number"
                        min={1}
                        max={2_500_000}
                        value={rankInput}
                        onChange={(e) => setRankInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="e.g. 4820"
                        className="relative w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-5 py-4 text-2xl font-black text-slate-900 dark:text-white tabular-nums placeholder-slate-300 dark:placeholder-slate-700 outline-none focus:border-emerald-500/50 dark:focus:border-emerald-500/40 focus:bg-white dark:focus:bg-white/[0.07] focus:shadow-[0_0_0_3px_rgba(16,185,129,0.12)] transition-all duration-200"
                      />
                      {rankInput && isValidRank && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="text-[10px] font-semibold text-emerald-400">Valid</span>
                        </div>
                      )}
                    </div>
                    {rankInput && !isValidRank && (
                      <p className="mt-2 text-xs text-rose-400 flex items-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-rose-400 shrink-0" />
                        Rank must be between 1 and 2,500,000
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Segmented tabs (score lookup modes) ── */}
            {inputMode === "score" && (
            <>
            <div className="flex w-full rounded-full bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.07] p-1 mb-7">
              {[
                { label: "Quick Lookup",  value: false, hint: "Total score only" },
                { label: "Detailed Lookup", value: true,  hint: "Subject-wise breakdown" },
              ].map(({ label, value, hint }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setIsAdvancedMode(value);
                    // Preserve subject inputs when switching — do NOT reset them
                  }}
                  className={`group flex-1 flex flex-col items-center rounded-full py-2.5 px-4 transition-all duration-250 ${
                    isAdvancedMode === value
                      ? "bg-emerald-500/15 border border-emerald-500/30 shadow-[0_0_18px_rgba(16,185,129,0.12)]"
                      : "hover:bg-slate-200/50 dark:hover:bg-white/[0.04] border border-transparent"
                  }`}
                >
                  <span className={`text-xs font-bold transition-colors duration-200 ${isAdvancedMode === value ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300"}`}>
                    {label}
                  </span>
                  <span className={`text-[10px] mt-0.5 transition-colors duration-200 ${isAdvancedMode === value ? "text-emerald-600/60 dark:text-emerald-500/60" : "text-slate-400 dark:text-slate-600 group-hover:text-slate-500"}`}>
                    {hint}
                  </span>
                </button>
              ))}
            </div>

            {/* ── Quick Estimate input ── */}
            <AnimatePresence initial={false}>
              {!isAdvancedMode && (
                <motion.div
                  key="quick"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="pb-4">
                    <label htmlFor="score-input" className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500 mb-3">
                      Your NEET Score (0 – 720)
                    </label>
                    <div className="relative group/input">
                      <div className="absolute inset-0 rounded-xl bg-emerald-500/20 opacity-0 blur-md transition-opacity duration-300 group-focus-within/input:opacity-100 pointer-events-none" />
                      <input
                        id="score-input"
                        type="number"
                        min={0}
                        max={720}
                        value={score}
                        onChange={(e) => setScore(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="e.g. 620"
                        className="relative w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-5 py-4 text-2xl font-black text-slate-900 dark:text-white tabular-nums placeholder-slate-300 dark:placeholder-slate-700 outline-none focus:border-emerald-500/50 dark:focus:border-emerald-500/40 focus:bg-white dark:focus:bg-white/[0.07] focus:shadow-[0_0_0_3px_rgba(16,185,129,0.12)] transition-all duration-200"
                      />
                      {score && isValidScore && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="text-[10px] font-semibold text-emerald-400">Valid</span>
                        </div>
                      )}
                    </div>
                    {score && !isValidScore && (
                      <p className="mt-2 text-xs text-rose-400 flex items-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-rose-400 shrink-0" />
                        Score must be between 0 and 720
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Pinpoint Accuracy subject inputs ── */}
            <AnimatePresence initial={false}>
              {isAdvancedMode && (
                <motion.div
                  key="pinpoint"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="pb-4 flex flex-col gap-4">
                    <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                      Subject-Wise Marks
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: "bio-input",  label: "Biology",   max: 360, val: biologyScoreInput,   set: setBiologyScoreInput,   color: "emerald" },
                        { id: "chem-input", label: "Chemistry", max: 180, val: chemistryScoreInput, set: setChemistryScoreInput, color: "cyan"    },
                        { id: "phy-input",  label: "Physics",   max: 180, val: physicsScoreInput,   set: setPhysicsScoreInput,   color: "violet"  },
                      ].map(({ id, label, max, val, set, color }) => {
                        const glow = color === "emerald" ? "focus:border-emerald-500/40" : color === "cyan" ? "focus:border-cyan-500/40" : "focus:border-violet-500/40";
                        const dot  = color === "emerald" ? "bg-emerald-400" : color === "cyan" ? "bg-cyan-400" : "bg-violet-400";
                        return (
                          <div key={id} className="flex flex-col gap-1.5">
                            <div className="flex items-center gap-1.5">
                              <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
                              <label htmlFor={id} className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                                {label}
                              </label>
                              <span className="text-[9px] text-slate-400 dark:text-slate-700 ml-auto">/{max}</span>
                            </div>
                            <input
                              id={id}
                              type="number"
                              min={0}
                              max={max}
                              value={val}
                              onChange={(e) => {
                                set(e.target.value);
                                const bio  = id === "bio-input"  ? parseInt(e.target.value, 10) || 0 : parseInt(biologyScoreInput,   10) || 0;
                                const chem = id === "chem-input" ? parseInt(e.target.value, 10) || 0 : parseInt(chemistryScoreInput, 10) || 0;
                                const phy  = id === "phy-input"  ? parseInt(e.target.value, 10) || 0 : parseInt(physicsScoreInput,   10) || 0;
                                setScore(String(bio + chem + phy));
                              }}
                              placeholder="0"
                              className={`w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-3 py-3 text-xl font-black text-slate-900 dark:text-white tabular-nums placeholder-slate-300 dark:placeholder-slate-700 outline-none ${glow} focus:bg-white dark:focus:bg-white/[0.07] focus:shadow-[0_0_0_3px_rgba(16,185,129,0.1)] transition-all duration-200`}
                            />
                          </div>
                        );
                      })}
                    </div>
                    {/* Live total bar */}
                    <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-white/[0.03] px-4 py-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600">Total</span>
                      <span className={`text-sm font-black tabular-nums ${isValidScore ? "text-emerald-600 dark:text-emerald-400" : score ? "text-rose-500 dark:text-rose-400" : "text-slate-400 dark:text-slate-500"}`}>
                        {score || "0"} <span className="font-normal text-slate-400 dark:text-slate-600">/ 720</span>
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            </>
            )}

            {/* ── Predict button ── */}
            <button
              onClick={handlePredict}
              disabled={!isValidInput || isWorking}
              className="group relative w-full overflow-hidden rounded-xl h-[56px] text-sm font-bold text-slate-950 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              style={{
                background: isValidInput && !isWorking
                  ? "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)"
                  : "var(--surface-elevated, #e2e8f0)",
              }}
            >
              {/* Animated shine sweep on hover */}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
              {/* Glow layer */}
              {isValidInput && !isWorking && (
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl shadow-[0_0_40px_rgba(16,185,129,0.6)]" />
              )}
              <span className="relative flex items-center justify-center gap-2.5">
                {loading ? (
                  <PredictingLoader />
                ) : (
                  <>
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    {inputMode === "rank" ? "Confirm My Official Rank" : "Get My Official 2026 Rank"}
                  </>
                )}
              </span>
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-rose-500/20 bg-rose-500/10 px-5 py-4 text-sm text-rose-400 flex items-start gap-3">
            <svg className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}

        {/* ── Results ─────────────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* ── Hero rank card ───────────────────────────────────────── */}
              {(() => {
                const { display, range } = getRankRange(result.input_mode, result.predicted_rank);
                const borderGrad = isAdvancedMode
                  ? "linear-gradient(135deg, rgba(6,182,212,0.6) 0%, rgba(124,58,237,0.4) 100%)"
                  : "linear-gradient(135deg, rgba(16,185,129,0.5) 0%, rgba(6,182,212,0.3) 100%)";
                return (
                  <motion.div
                    ref={rankCardRef}
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0}
                    className="rounded-2xl p-[1px]"
                    style={{ background: borderGrad }}
                  >
                    {/* Card surface — elegant frosted white in light, deep navy in dark */}
                    <div className="rounded-2xl bg-white dark:bg-[#0a1628] p-8 relative overflow-hidden shadow-[0_4px_32px_rgba(15,23,42,0.08)] dark:shadow-none">
                      {/* Background radial glow — adapted per mode */}
                      <div
                        className="pointer-events-none absolute inset-0 opacity-25 dark:opacity-25"
                        style={{
                          background: isAdvancedMode
                            ? "radial-gradient(ellipse at top left, rgba(6,182,212,0.18) 0%, transparent 70%)"
                            : "radial-gradient(ellipse at top left, rgba(16,185,129,0.14) 0%, transparent 70%)",
                        }}
                      />

                      <div className="relative">
                        {/* Mode badge */}
                        <div className="flex items-center gap-3 mb-5">
                          <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
                            isAdvancedMode
                              ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
                              : "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          }`}>
                            <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${isAdvancedMode ? "bg-cyan-500" : "bg-emerald-500"}`} />
                            {result.input_mode === "rank" ? "Self-Declared" : isAdvancedMode ? "Detailed Lookup" : "Quick Lookup"}
                          </div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-600">
                            Official 2026 Rank Bracket
                          </p>
                        </div>

                        {/* Rank display — gradient text is vivid on both surfaces */}
                        <p
                          className="text-[5.5rem] font-black tabular-nums leading-none mb-2 tracking-tight bg-clip-text text-transparent"
                          style={{
                            backgroundImage: isAdvancedMode
                              ? "linear-gradient(135deg, #0891b2 0%, #7c3aed 100%)"
                              : "linear-gradient(135deg, #059669 0%, #0891b2 100%)",
                          }}
                        >
                          {display}
                        </p>

                        {/* Range subtext */}
                        <p className={`text-xs font-semibold mb-4 tabular-nums ${isAdvancedMode ? "text-cyan-600/70 dark:text-cyan-400/60" : "text-emerald-600/70 dark:text-emerald-400/60"}`}>
                          {range}
                        </p>

                        {/* Rank label */}
                        <p className="text-base font-medium text-slate-500 dark:text-slate-300 mb-6">
                          {getRankLabel(result.predicted_rank)}
                        </p>

                        {/* Subject marks reference — only in Detailed Lookup mode */}
                        {isAdvancedMode && result.input_mode === "score" && (
                          <div className="mb-5 rounded-xl border border-cyan-500/25 bg-cyan-50 dark:bg-cyan-500/[0.08] p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <svg className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                              </svg>
                              <span className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">Subject-Wise Breakdown</span>
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                              Biology ({biologyScoreInput || "–"}), Chemistry ({chemistryScoreInput || "–"}), and Physics ({physicsScoreInput || "–"}) marks recorded for reference. Your total score was matched directly against the official 2026 dataset — no estimation applied.
                            </p>
                          </div>
                        )}

                        {/* Impossible score warning */}
                        {impossibleScoreInfo && (
                          <div className="mb-5 p-4 bg-amber-50 dark:bg-amber-500/10 border border-amber-300 dark:border-amber-500/20 rounded-xl text-sm text-amber-700 dark:text-amber-400/90 text-left leading-relaxed">
                            <strong className="flex items-center gap-2 mb-1.5 text-amber-700 dark:text-amber-400">
                              <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                              </svg>
                              Mathematically Impossible Score
                            </strong>
                            Under NTA +4/−1 marking, a score of {impossibleScoreInfo.original} cannot be achieved. Calculated using closest valid score:{" "}
                            <span className="font-bold text-amber-800 dark:text-amber-300">{impossibleScoreInfo.fallback}</span>.
                          </div>
                        )}

                        {/* Deterministic accuracy badge — no more ML confidence tiers */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-50 dark:bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                          <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                          </svg>
                          {result.input_mode === "rank" ? "Official Rank" : "100% Official Accuracy"}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })()}

              {/* ── Stat grid ───────────────────────────────────────────── */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={1}
                className="grid grid-cols-2 gap-4 sm:grid-cols-4"
              >
                {result.input_mode === "rank" ? (
                  <StatCard label="Rank entered" value={formatRank(result.predicted_rank)} sub="self-declared" />
                ) : (
                  <StatCard label="Score entered" value={String(result.score)} sub="out of 720" />
                )}
                <StatCard
                  label="Percentile"
                  value={`${((1 - result.predicted_rank / 2_400_000) * 100).toFixed(2)}%`}
                  sub="based on 24L candidates"
                />
                <StatCard label="AIQ seats" value="~6,000" sub="available nationally" />
                <StatCard label="State quota" value="~54,000" sub="across all states" />
              </motion.div>

              {/* ── Counseling outlook ──────────────────────────────────── */}
              <motion.div
                ref={outlookRef}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={2}
                className="rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.04] shadow-sm dark:shadow-none p-6"
              >
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
                  Counseling Outlook
                </h2>
                <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-400">
                  {result.predicted_rank <= 1_000 && (
                    <li className="flex gap-2">
                      <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                      Strong AIQ candidate — check AIIMS, JIPMER, and top government colleges.
                    </li>
                  )}
                  {result.predicted_rank <= 10_000 && (
                    <li className="flex gap-2">
                      <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                      Eligible for most state government quota seats under AIQ round 1.
                    </li>
                  )}
                  {result.predicted_rank <= 50_000 && (
                    <li className="flex gap-2">
                      <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      </span>
                      Consider stray vacancy and mop-up rounds for state government seats.
                    </li>
                  )}
                  {result.predicted_rank > 50_000 && (
                    <li className="flex gap-2">
                      <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-rose-100 dark:bg-rose-900 flex items-center justify-center">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                      </span>
                      Focus on private and deemed universities; explore NRI / management quota.
                    </li>
                  )}
                  <li className="flex gap-2">
                    <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                    </span>
                    AI-generated estimate. Always verify with official MCC / state counseling data.
                  </li>
                </ul>
              </motion.div>

              {/* ── Recommended Colleges ────────────────────────────────── */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={3}
              >
                {/* Section header + controls */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-3">
                  <div className="flex items-start gap-2">
                    <div>
                      <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
                        Recommended Colleges
                      </h2>
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                        Closing rank ≥ {formatRank(result.predicted_rank - 500)} — sorted most competitive first
                      </p>
                    </div>
                    {/* Replay coach-mark guide */}
                    <button
                      onClick={() => {
                        try { sessionStorage.removeItem("ms-coach-done"); } catch {}
                        setCoachPhase("wishlist");
                        const t1 = setTimeout(() => setCoachPhase("trend"), 3000);
                        const t2 = setTimeout(() => {
                          setCoachPhase(null);
                          try { sessionStorage.setItem("ms-coach-done", "1"); } catch {}
                        }, 6000);
                        // Store cleanup in a closure — component won't unmount mid-sequence normally
                        return () => { clearTimeout(t1); clearTimeout(t2); };
                      }}
                      title="Replay table guide"
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400 hover:text-emerald-500 hover:border-emerald-400/50 transition-colors"
                    >
                      <Info className="h-3 w-3" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Category filter dropdown */}
                    <div className="relative">
                      <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)}
                        className="appearance-none rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pl-3 pr-8 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition cursor-pointer"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat === "All" ? "All Categories" : cat}
                          </option>
                        ))}
                      </select>
                      <svg
                        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                      </svg>
                    </div>

                    {/* Download PDF — White Coat only */}
                    {userTier === "White Coat" ? (
                      <button
                        onClick={handleDownloadPDF}
                        disabled={pdfLoading || collegesLoading}
                        title="Download prediction report as PDF"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {pdfLoading ? (
                          <><Spinner /> Generating…</>
                        ) : (
                          <><Download className="h-3.5 w-3.5" /> Download PDF</>
                        )}
                      </button>
                    ) : (
                      <button
                        disabled
                        title="Upgrade to White Coat to download PDF reports"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-400 dark:text-slate-600 cursor-not-allowed select-none blur-[1px] opacity-50"
                        aria-hidden="true"
                      >
                        <Download className="h-3.5 w-3.5" /> Download PDF
                      </button>
                    )}

                    {collegesLoading && (
                      <span className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Spinner /> Loading…
                      </span>
                    )}
                    {!collegesLoading && colleges.length > 0 && (
                      <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap">
                        {filteredColleges.length} of {colleges.length}
                      </span>
                    )}
                  </div>
                </div>

                {/* ── Advanced Filter Bar ── */}
                {colleges.length > 0 && (
                  <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/50 backdrop-blur px-3 py-2.5">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mr-1">
                      Filter
                    </span>

                    {/* Institute Type pills */}
                    <div className="flex gap-1 flex-wrap">
                      {INSTITUTE_TYPES.map((t) => (
                        <button
                          key={t}
                          onClick={() => setInstituteTypeFilter(t)}
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${
                            instituteTypeFilter === t
                              ? "bg-emerald-500 text-white"
                              : "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>

                    <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1 hidden sm:block" />

                    {/* State filter */}
                    <div className="flex gap-1">
                      {(["All India", "My State"] as StateFilter[]).map((s) => (
                        <button
                          key={s}
                          onClick={() => setStateFilter(s)}
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${
                            stateFilter === s
                              ? "bg-sky-500 text-white"
                              : "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>

                    <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1 hidden sm:block" />

                    {/* Fee bracket */}
                    <div className="flex gap-1 flex-wrap">
                      {FEE_BRACKETS.map(({ label, value }) => (
                        <button
                          key={value}
                          onClick={() => setFeeBracketFilter(value)}
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${
                            feeBracketFilter === value
                              ? "bg-amber-500 text-white"
                              : "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    {/* Active filter count badge */}
                    {(instituteTypeFilter !== "All" || stateFilter !== "All India" || feeBracketFilter !== "Any") && (
                      <button
                        onClick={() => {
                          setInstituteTypeFilter("All");
                          setStateFilter("All India");
                          setFeeBracketFilter("Any");
                        }}
                        className="ml-auto text-[10px] text-slate-500 hover:text-rose-400 transition-colors"
                      >
                        Clear filters
                      </button>
                    )}
                  </div>
                )}

                {/* Colleges error */}
                {collegesError && (
                  <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950 px-5 py-4 text-sm text-rose-700 dark:text-rose-400">
                    {collegesError}
                  </div>
                )}

                {/* Loading skeleton */}
                {collegesLoading && (
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="flex gap-4 px-4 py-4 border-b border-slate-100 dark:border-slate-800 last:border-0 animate-pulse"
                      >
                        <div className="flex-1 space-y-2">
                          <div className="h-3 w-2/3 rounded bg-slate-100 dark:bg-slate-800" />
                          <div className="h-2.5 w-1/3 rounded bg-slate-100 dark:bg-slate-800" />
                        </div>
                        <div className="h-3 w-16 rounded bg-slate-100 dark:bg-slate-800 self-center" />
                      </div>
                    ))}
                  </div>
                )}

                {/* Table */}
                {!collegesLoading && !collegesError && filteredColleges.length > 0 && (
                  <div className="relative">
                  <div
                    ref={collegesTableRef}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900"
                  >
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                          <th className="py-2.5 pl-3 pr-1 w-8" aria-label="Shortlist" />
                          <th className="py-2.5 pl-1 pr-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            College
                          </th>
                          <th className="py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 hidden sm:table-cell">
                            Type
                          </th>
                          <th className="py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 hidden md:table-cell">
                            Category · Quota
                          </th>
                          <th className="py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-right">
                            Closing Rank
                          </th>
                          <th className="py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-right hidden sm:table-cell">
                            Fees
                          </th>
                          <th className="py-2.5 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-right">
                            Chances
                          </th>
                          <th className="py-2.5 pr-3 pl-1 w-8" aria-label="Trend" />
                        </tr>
                      </thead>
                      <tbody>
                        {/* Free tier: show only top 2 rows; White Coat: show all */}
                        {(userTier === "Free"
                          ? filteredColleges.slice(0, 2)
                          : filteredColleges
                        ).map((c, idx) => (
                          <CollegeRow
                            key={c._id}
                            cutoff={c}
                            predictedRank={result.predicted_rank}
                            isShortlisted={shortlistIds.has(c.collegeId._id)}
                            onToggleShortlist={handleShortlistToggle}
                            isToggling={shortlistToggling === c.collegeId._id}
                            isExpanded={expandedTrendId === c._id}
                            onToggleExpand={() =>
                              setExpandedTrendId((prev) => (prev === c._id ? null : c._id))
                            }
                            coachMark={idx === 0 ? coachPhase : null}
                          />
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* ── Paywall gate — shown for Free tier when >2 colleges ── */}
                  {userTier === "Free" && filteredColleges.length > 2 && (
                    <div className="absolute bottom-0 left-0 right-0 z-10 flex flex-col items-center justify-center gap-4 rounded-b-2xl border-t border-emerald-500/10 px-6 pb-6 pt-12 backdrop-blur-md bg-slate-950/75">
                      <div className="flex flex-col items-center gap-2 text-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10">
                          <Lock className="h-5 w-5 text-emerald-400" />
                        </div>
                        <p className="text-sm font-semibold text-slate-100">
                          Unlock your exhaustive prediction pipeline
                        </p>
                        <p className="text-xs text-slate-400 max-w-xs">
                          {filteredColleges.length - 2} more matched colleges are hidden. Upgrade for full access to all predictions, advanced filters, and the choice-filling canvas.
                        </p>
                      </div>

                      <div className="flex flex-col items-center gap-2">
                        <p className="text-xs text-slate-400">
                          Upgrade to Medical Safar
                        </p>
                        <CipherBadge
                          onClick={handleUpgrade}
                          className={checkoutLoading ? "opacity-50 cursor-wait" : "cursor-pointer"}
                        />
                        <p className="text-[10px] text-slate-500">₹499 · One-time · Instant access</p>
                      </div>
                    </div>
                  )}
                  </div>
                )}

                {/* Empty state — with SVG watermark */}
                {!collegesLoading && !collegesError && filteredColleges.length === 0 && (
                  <CollegesEmptyState filtered={categoryFilter !== "All"} />
                )}

                {/* Chances legend */}
                {!collegesLoading && filteredColleges.length > 0 && (
                  <div className="mt-3 flex items-center gap-5 flex-wrap">
                    {(
                      Object.entries(chancesMeta) as [
                        ChancesLabel,
                        (typeof chancesMeta)[ChancesLabel],
                      ][]
                    ).map(([key, { classes }]) => (
                      <span
                        key={key}
                        className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500"
                      >
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${classes}`}
                        >
                          {key}
                        </span>
                        {key === "Dream" && "closing rank below your rank"}
                        {key === "Target" && "within ±500 of your rank"}
                        {key === "Safe" && "comfortably above your rank"}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* ── Choice-Filling Canvas — White Coat only ──────────────── */}
              {session?.user?.email && (
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={4}
                >
                  {userTier === "White Coat" ? (
                    <ChoiceCanvas
                      items={shortlist}
                      userEmail={session.user.email}
                      bearerToken={bearerToken}
                      onReorder={setShortlist}
                      onRemove={(collegeId) => handleShortlistToggle(collegeId)}
                    />
                  ) : (
                    /* Blurred locked placeholder */
                    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                      <div className="pointer-events-none select-none blur-sm opacity-40 p-5">
                        <p className="text-sm font-bold text-slate-900 dark:text-slate-50 mb-3">Choice-Filling Canvas</p>
                        {[1, 2, 3].map((n) => (
                          <div key={n} className="flex items-center gap-3 mb-2 p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                            <div className="h-7 w-7 rounded-lg bg-emerald-500/20" />
                            <div className="flex-1 space-y-1.5">
                              <div className="h-2.5 w-1/2 rounded bg-slate-300 dark:bg-slate-700" />
                              <div className="h-2 w-1/3 rounded bg-slate-200 dark:bg-slate-700/60" />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-950/60 backdrop-blur-sm rounded-2xl">
                        <Lock className="h-5 w-5 text-emerald-400" />
                        <p className="text-xs font-semibold text-slate-200 text-center max-w-xs px-4">
                          Choice-Filling Canvas is a White Coat feature
                        </p>
                        <CipherBadge onClick={handleUpgrade} className="cursor-pointer" />
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* ── AI Counselor Terminal ────────────────────────────────── */}
              {session?.user?.email && (
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={5}
                >
                  <div className="mb-1">
                    <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
                      AI Counseling Assistant
                    </h2>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                      Ask anything about NEET counseling, college eligibility, and round strategies
                    </p>
                  </div>

                  {userTier === "White Coat" ? (
                    <AICounselorTerminal userEmail={session.user.email} bearerToken={bearerToken} />
                  ) : (
                    /* Blurred locked placeholder */
                    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                      {/* Fake terminal skeleton */}
                      <div className="pointer-events-none select-none blur-sm opacity-35">
                        <div className="flex items-center gap-3 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
                          <div className="h-8 w-8 rounded-full bg-emerald-500/20" />
                          <div className="space-y-1.5">
                            <div className="h-2.5 w-36 rounded bg-slate-200 dark:bg-slate-700" />
                            <div className="h-2 w-24 rounded bg-slate-100 dark:bg-slate-800" />
                          </div>
                        </div>
                        <div className="px-5 py-4 space-y-3 min-h-[180px]">
                          {[["70%", "left"], ["55%", "right"], ["80%", "left"]].map(([w, side], i) => (
                            <div key={i} className={`flex ${side === "right" ? "justify-end" : ""}`}>
                              <div
                                className="h-8 rounded-2xl bg-slate-100 dark:bg-slate-800"
                                style={{ width: w }}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-slate-200 dark:border-slate-800 px-4 py-3">
                          <div className="h-10 rounded-xl bg-slate-100 dark:bg-slate-800" />
                        </div>
                      </div>
                      {/* Lock overlay */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-950/60 backdrop-blur-sm rounded-2xl">
                        <Sparkles className="h-6 w-6 text-emerald-400" />
                        <p className="text-xs font-semibold text-slate-200 text-center max-w-xs px-4">
                          AI Counselor is a White Coat exclusive feature
                        </p>
                        <p className="text-[11px] text-slate-400 text-center max-w-xs px-4">
                          Get RAG-powered answers about counseling rounds, college eligibility, and cutoff trends
                        </p>
                        <CipherBadge onClick={handleUpgrade} className="cursor-pointer mt-1" />
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Initial empty state ──────────────────────────────────────── */}
        {!result && !error && !loading && (
          <div className="relative rounded-2xl border border-dashed border-white/[0.07] py-28 text-center overflow-hidden">
            <Image
              src="/assets/medicalsafar-icon.svg"
              alt=""
              aria-hidden="true"
              width={288}
              height={288}
              className="absolute inset-0 m-auto w-72 h-72 select-none pointer-events-none"
              style={{ opacity: 0.04 }}
            />
            <p className="relative text-sm font-medium text-slate-600">
              Enter your score or rank above and click{" "}
              <span className="text-emerald-500 font-semibold">Get My Official 2026 Rank</span>
              {" "}to see your results.
            </p>
          </div>
        )}

        {/* ── Transparency Report — always visible below fold ──────────── */}
        <div className="border-t border-white/[0.04] mt-12">
          <TransparencyReport />
        </div>

        {/* ── Tie-Breaker Visualization ────────────────────────────────── */}
        <div className="border-t border-white/[0.04]">
          <TieBreakerViz />
        </div>
      </main>

      <footer className="border-t border-slate-200 dark:border-white/[0.05] py-5 text-center text-xs text-slate-400 dark:text-slate-700">
        © 2026 Medical Safar — predictions are estimates only.
      </footer>
    </div>
  );
}
