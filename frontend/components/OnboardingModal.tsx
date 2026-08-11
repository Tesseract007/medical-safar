"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const STATES = [
  "Andhra Pradesh",
  "Delhi",
  "Karnataka",
  "Maharashtra",
  "Rajasthan",
  "Tamil Nadu",
  "Uttar Pradesh",
  "West Bengal",
  "Other",
];

const CATEGORIES = ["General", "OBC", "SC", "ST", "EWS"] as const;
const BRANCHES = ["MBBS", "BDS", "BAMS"] as const;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface OnboardingModalProps {
  userEmail: string;
  userName?: string;
  bearerToken?: string | null;
  onComplete: () => void;
}

// ---------------------------------------------------------------------------
// Styled select
// ---------------------------------------------------------------------------

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-widest text-slate-400">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 pr-10 text-sm font-medium text-slate-100 placeholder-slate-500 outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all cursor-pointer"
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {/* Custom chevron */}
        <svg
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Modal
// ---------------------------------------------------------------------------

export default function OnboardingModal({ userEmail, userName, bearerToken, onComplete }: OnboardingModalProps) {
  const [homeState, setHomeState] = useState("");
  const [category, setCategory] = useState("");
  const [targetBranch, setTargetBranch] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const isValid = homeState !== "" && category !== "" && targetBranch !== "";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    setSaving(true);
    setError(null);

    try {
      // Strip any trailing slash from the base URL to prevent double-slash 404s
      const base = (process.env.NEXT_PUBLIC_BACKEND_URL ?? "").replace(/\/$/, "");
      const res = await fetch(`${base}/api/users/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {}),
        },
        body: JSON.stringify({
          email: userEmail,
          name: userName,
          homeState,
          category,
          targetBranch,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error ?? `Backend error ${res.status}`);
      }

      // Show success tick briefly before unmounting
      setSaved(true);
      setTimeout(onComplete, 900);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    // Overlay
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-slate-950/60"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Modal panel */}
      <motion.div
        className="w-full max-w-md rounded-2xl border border-emerald-500/20 bg-slate-900 shadow-[0_0_40px_rgba(16,185,129,0.1)] overflow-hidden"
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-5 border-b border-slate-800">
          <div className="flex items-center gap-3 mb-3">
            <Image
              src="/assets/medicalsafar-icon.svg"
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              className="h-8 w-8 opacity-80"
            />
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Medical Safar
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-50 leading-snug">
            Personalise your experience
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Tell us about yourself so we can tailor your college predictions.
          </p>
        </div>

        {/* Form */}
        <AnimatePresence mode="wait">
          {saved ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 py-14 px-6"
            >
              <CheckCircle2 className="h-12 w-12 text-emerald-400" strokeWidth={1.5} />
              <p className="text-base font-semibold text-slate-50">Profile saved!</p>
              <p className="text-sm text-slate-400">Setting up your dashboard…</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="px-6 py-5 flex flex-col gap-4"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <SelectField
                id="homeState"
                label="Home State"
                value={homeState}
                onChange={setHomeState}
                options={STATES}
                placeholder="Select your home state"
              />
              <SelectField
                id="category"
                label="Reservation Category"
                value={category}
                onChange={setCategory}
                options={CATEGORIES}
                placeholder="Select your category"
              />
              <SelectField
                id="targetBranch"
                label="Target Branch"
                value={targetBranch}
                onChange={setTargetBranch}
                options={BRANCHES}
                placeholder="Select your target branch"
              />

              {/* Error */}
              {error && (
                <p className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-xs text-rose-400">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={!isValid || saving}
                className="mt-1 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-sm font-semibold text-white transition-all duration-300 hover:from-emerald-400 hover:to-teal-400 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(16,185,129,0.35)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
              >
                {saving ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
                    </svg>
                    Saving…
                  </>
                ) : (
                  "Save & Continue"
                )}
              </button>

              <p className="text-center text-[11px] text-slate-500">
                You can update these preferences anytime from your profile.
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
