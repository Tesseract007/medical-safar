"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MessageCircle, X, CheckCircle2, Loader2 } from "lucide-react";
import { CONTACT_PHONE_E164, CONTACT_MAILTO_URL, CONTACT_WHATSAPP_URL } from "@/components/FAQAndFooter";

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const AUTO_CLOSE_AFTER_SUCCESS_MS = 2_500;
const AUTO_OPEN_DELAY_MS = 5_000;
const AUTO_OPEN_SESSION_KEY = "counsellingPopupShown";
const MANUAL_OPEN_EVENT = "lead-popup:open";

/**
 * Opens the LeadPopup from anywhere in the app (e.g. a Hero CTA), regardless
 * of whether the once-per-session auto-trigger has already fired.
 */
export function openLeadPopup() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(MANUAL_OPEN_EVENT));
  }
}

const COURSE_OPTIONS = [
  "MBBS",
  "BDS (Dental)",
  "MD/MS (PG)",
  "BAMS / BHMS / BNYS (AYUSH)",
  "Allied Health / Nursing",
  "Not sure yet",
] as const;

type Step = "form" | "success";

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function LeadPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<Step>("form");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [consent, setConsent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isNameValid = name.trim().length >= 2;
  const isPhoneValid = /^[6-9]\d{9}$/.test(phone.trim());
  const isFormValid = isNameValid && isPhoneValid && consent;

  // ── Auto-open trigger — fires once per browser session, 5s after mount ──
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(AUTO_OPEN_SESSION_KEY)) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem(AUTO_OPEN_SESSION_KEY, "true");
    }, AUTO_OPEN_DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  // ── Manual open trigger — always opens, regardless of auto-trigger state ──
  useEffect(() => {
    function handleManualOpen() {
      setStep("form");
      setIsOpen(true);
    }
    window.addEventListener(MANUAL_OPEN_EVENT, handleManualOpen);
    return () => window.removeEventListener(MANUAL_OPEN_EVENT, handleManualOpen);
  }, []);

  // ── Auto-close after success ─────────────────────────────────────────────
  useEffect(() => {
    if (step !== "success") return;
    const timer = setTimeout(() => setIsOpen(false), AUTO_CLOSE_AFTER_SUCCESS_MS);
    return () => clearTimeout(timer);
  }, [step]);

  function dismiss() {
    setIsOpen(false);
  }

  async function handleSubmit() {
    if (!isFormValid || loading) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          course,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error ?? "Could not submit. Please try again.");
      }

      setStep("success");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not submit. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md bg-black/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={dismiss}
        >
          <motion.div
            className="relative w-full max-w-sm rounded-3xl border border-emerald-500/15 bg-white dark:bg-[#0c1122] shadow-[0_20px_60px_rgba(0,0,0,0.35)] overflow-hidden"
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="px-7 pt-9 pb-7 flex flex-col items-center text-center">
              {/* Icon badge */}
              <div className="mb-4 rounded-2xl bg-emerald-500/10 p-4 text-emerald-600 dark:text-emerald-400">
                <Phone className="h-6 w-6" strokeWidth={2} />
              </div>

              <AnimatePresence mode="wait">
                {step === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-3 py-4"
                  >
                    <CheckCircle2 className="h-12 w-12 text-emerald-500" strokeWidth={1.5} />
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Thank you!
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
                      Our counsellor will reach out shortly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="w-full"
                  >
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      Get Free Guidance
                    </h2>
                    <p className="mt-1.5 mb-6 text-sm text-slate-500 dark:text-slate-400">
                      Share your details and our counsellor will reach out to you shortly.
                    </p>

                    <div className="flex flex-col gap-3.5 text-left">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="lead-name" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Full Name
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Priya Sharma"
                          className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 outline-none focus:border-emerald-500/50 focus:bg-white dark:focus:bg-white/[0.07] focus:ring-2 focus:ring-emerald-500/15 transition-all"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="lead-phone" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Phone Number
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400 dark:text-slate-500">
                            +91
                          </span>
                          <input
                            id="lead-phone"
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                            placeholder="98765 43210"
                            className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] pl-12 pr-4 py-3 text-sm font-medium tabular-nums text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 outline-none focus:border-emerald-500/50 focus:bg-white dark:focus:bg-white/[0.07] focus:ring-2 focus:ring-emerald-500/15 transition-all"
                          />
                        </div>
                        {phone && !isPhoneValid && (
                          <p className="text-[11px] text-rose-400">Enter a valid 10-digit mobile number.</p>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="lead-email" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Email <span className="text-slate-400 dark:text-slate-600 font-normal">(optional)</span>
                        </label>
                        <input
                          id="lead-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 outline-none focus:border-emerald-500/50 focus:bg-white dark:focus:bg-white/[0.07] focus:ring-2 focus:ring-emerald-500/15 transition-all"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="lead-course" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Course of Interest <span className="text-slate-400 dark:text-slate-600 font-normal">(optional)</span>
                        </label>
                        <div className="relative">
                          <select
                            id="lead-course"
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                            className="w-full appearance-none rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-4 py-3 pr-10 text-sm font-medium text-slate-900 dark:text-white outline-none focus:border-emerald-500/50 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-emerald-500/15 transition-all cursor-pointer"
                          >
                            <option value="" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                              Select a course
                            </option>
                            {COURSE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                                {opt}
                              </option>
                            ))}
                          </select>
                          <svg
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                          </svg>
                        </div>
                      </div>

                      <label className="flex items-start gap-2.5 mt-1 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={consent}
                          onChange={(e) => setConsent(e.target.checked)}
                          className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 dark:border-slate-600 text-emerald-500 focus:ring-emerald-500/40 cursor-pointer"
                        />
                        <span className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                          I hereby authorise Medical Safar and its representatives to contact me via
                          phone call, SMS, WhatsApp, or email regarding my admission enquiry.
                        </span>
                      </label>

                      {error && (
                        <p className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-xs text-rose-400">
                          {error}
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={!isFormValid || loading}
                        className="mt-1 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 text-sm font-bold text-white transition-all duration-300 hover:bg-emerald-400 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(16,185,129,0.35)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
                      >
                        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Submit & Get Guidance"}
                      </button>

                      {/* Direct contact — bypass the form entirely */}
                      <div className="mt-6 border-t border-white/10 pt-4">
                        <p className="text-sm text-slate-400">Or reach out directly:</p>

                        <a
                          href={CONTACT_WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-center gap-2 px-4 py-3 mb-3 mt-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_15px_rgba(37,211,102,0.4)]"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Chat on WhatsApp
                        </a>

                        <div className="flex flex-col sm:flex-row gap-3">
                          <a
                            href={`tel:${CONTACT_PHONE_E164}`}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 text-sm font-medium transition-all hover:bg-emerald-500/20 hover:text-emerald-400 hover:border-emerald-500/30 active:scale-95"
                          >
                            <Phone className="w-4 h-4" />
                            +91 91221 26891
                          </a>
                          <a
                            href={CONTACT_MAILTO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 text-sm font-medium transition-all hover:bg-emerald-500/20 hover:text-emerald-400 hover:border-emerald-500/30 active:scale-95"
                          >
                            <Mail className="w-4 h-4" />
                            Email Us
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
