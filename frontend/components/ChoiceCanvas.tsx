"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { GripVertical, X, Download } from "lucide-react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ShortlistCollege {
  _id: string;          // shortlist subdocument _id
  collegeId: {
    _id: string;
    name: string;
    state: string;
    type: string;
    fees: number;
  };
  order: number;
}

interface ChoiceCanvasProps {
  items: ShortlistCollege[];
  userEmail: string;
  bearerToken?: string | null;
  onReorder: (updated: ShortlistCollege[]) => void;
  onRemove: (collegeId: string) => void;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatFees(fees: number): string {
  if (fees >= 100_000) return `₹${(fees / 100_000).toFixed(1)}L/yr`;
  return `₹${fees.toLocaleString("en-IN")}/yr`;
}

const typeColors: Record<string, string> = {
  Government: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800",
  Private:    "text-amber-600  dark:text-amber-400  bg-amber-50  dark:bg-amber-950  border-amber-200  dark:border-amber-800",
  Deemed:     "text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950 border-violet-200 dark:border-violet-800",
};

// ---------------------------------------------------------------------------
// Export to CSV
// ---------------------------------------------------------------------------

function exportMCCChoiceList(items: ShortlistCollege[]) {
  const rows = [
    ["Choice #", "College Name", "State", "Type", "Annual Fees"],
    ...items.map((item, i) => [
      String(i + 1),
      item.collegeId.name,
      item.collegeId.state,
      item.collegeId.type,
      formatFees(item.collegeId.fees),
    ]),
  ];

  const csv = rows
    .map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "MedicalSafar-MCC-ChoiceList.csv";
  a.click();
  URL.revokeObjectURL(url);
}

// ---------------------------------------------------------------------------
// Individual draggable card
// ---------------------------------------------------------------------------

function ChoiceCard({
  item,
  index,
  onRemove,
}: {
  item: ShortlistCollege;
  index: number;
  onRemove: (collegeId: string) => void;
}) {
  const college = item.collegeId;
  const badge =
    typeColors[college?.type] ??
    "text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700";

  return (
    <motion.div layout className="w-full">
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-3 group hover:border-emerald-500/40 transition-colors duration-150">
        {/* Drag handle */}
        <div className="shrink-0 cursor-grab active:cursor-grabbing text-slate-300 dark:text-slate-700 group-hover:text-slate-400 dark:group-hover:text-slate-500 transition-colors">
          <GripVertical className="h-4 w-4" />
        </div>

        {/* Choice number */}
        <div className="shrink-0 w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
          <span className="text-xs font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
            {index + 1}
          </span>
        </div>

        {/* College info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-50 truncate leading-snug">
            {college?.name ?? "Unknown College"}
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            {college?.state} · {formatFees(college?.fees ?? 0)}
          </p>
        </div>

        {/* Type badge */}
        <span className={`hidden sm:inline-block shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badge}`}>
          {college?.type}
        </span>

        {/* Remove button */}
        <button
          onClick={() => onRemove(college?._id)}
          title="Remove from shortlist"
          className="shrink-0 h-6 w-6 rounded-md flex items-center justify-center text-slate-300 dark:text-slate-700 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Canvas
// ---------------------------------------------------------------------------

export default function ChoiceCanvas({
  items,
  userEmail,
  bearerToken,
  onReorder,
  onRemove,
}: ChoiceCanvasProps) {
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Called by Reorder.Group when the user finishes dragging
  function handleReorder(reordered: ShortlistCollege[]) {
    onReorder(reordered);

    // Debounce the backend PUT so rapid drags don't spam the API
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(async () => {
      const orderedCollegeIds = reordered.map((item) => item.collegeId._id);
      try {
        await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/shortlist/reorder`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            ...(bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {}),
          },
          body: JSON.stringify({ email: userEmail, orderedCollegeIds }),
        });
      } catch {
        // Silent — user preference already updated in local state
      }
    }, 600);
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50 tracking-tight">
            Choice-Filling Canvas
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            Drag to reorder · Changes saved automatically
          </p>
        </div>

        {items.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {items.length} saved
            </span>
            <button
              onClick={() => exportMCCChoiceList(items)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 transition-all hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:-translate-y-0.5"
            >
              <Download className="h-3 w-3" />
              Export MCC List
            </button>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4">
        <AnimatePresence mode="wait">
          {items.length === 0 ? (
            /* ── Empty state ── */
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative flex flex-col items-center justify-center py-16 text-center overflow-hidden"
            >
              <Image
                src="/assets/medicalsafar-icon.svg"
                alt=""
                aria-hidden="true"
                width={192}
                height={192}
                className="absolute inset-0 m-auto w-48 h-48 select-none pointer-events-none"
                style={{ opacity: 0.05 }}
              />
              <p className="relative text-sm font-medium text-slate-500 dark:text-slate-400">
                Your shortlist is empty
              </p>
              <p className="relative mt-1 text-xs text-slate-400 dark:text-slate-500 max-w-xs">
                Click the{" "}
                <span className="inline-block text-emerald-500">
                  <svg className="inline h-3 w-3 mb-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
                  </svg>
                </span>{" "}
                bookmark icon on any college in the recommendations table to add it here.
              </p>
            </motion.div>
          ) : (
            /* ── Draggable list ── */
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Reorder.Group
                axis="y"
                values={items}
                onReorder={handleReorder}
                className="flex flex-col gap-2"
              >
                <AnimatePresence initial={false}>
                  {items.map((item, index) => (
                    <Reorder.Item
                      key={item.collegeId._id}
                      value={item}
                      className="list-none"
                    >
                      <ChoiceCard
                        item={item}
                        index={index}
                        onRemove={onRemove}
                      />
                    </Reorder.Item>
                  ))}
                </AnimatePresence>
              </Reorder.Group>

              <p className="mt-4 text-center text-[11px] text-slate-400 dark:text-slate-600">
                Sequence is saved instantly. Export as CSV to use in the MCC portal.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
