"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Target,
  ShieldCheck,
  Receipt,
  FileText,
  UserCheck,
  Map,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
} from "lucide-react";
import { CONTACT_PHONE_E164, CONTACT_MAILTO_URL } from "@/components/FAQAndFooter";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const DIFFERENCE_POINTS = [
  {
    icon: Target,
    title: "Rank-to-College Reality Check",
    body: "We map your actual NEET rank and budget to colleges genuinely within reach — no wish lists.",
  },
  {
    icon: ShieldCheck,
    title: "Independent & Scam-Free",
    body: "No \u2018guaranteed seat\u2019 promises. We protect you from seat-blocking traps and hidden donation demands.",
  },
  {
    icon: Receipt,
    title: "Fees in Plain Numbers",
    body: "State, deemed, and NRI fee slabs spelled out clearly. Know what every seat actually costs.",
  },
  {
    icon: FileText,
    title: "KEA & MCC Mastery",
    body: "Step-by-step registration, document verification, and choice-filling strategy across all quotas.",
  },
  {
    icon: UserCheck,
    title: "One Dedicated Counsellor",
    body: "You speak to a person, not a call centre. The same expert stays with you from first call to final allotment.",
  },
  {
    icon: Map,
    title: "Across India's Colleges",
    body: "Guidance across NMC-recognised MBBS and BDS colleges from Bengaluru to Manipal and beyond.",
  },
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function AboutContent() {
  const [isExpanded, setIsExpanded] = useState(false);

  // Auto-expand when the user arrives via a #about link (e.g. the header's
  // hamburger menu) so the content unfolds as they scroll down to it.
  useEffect(() => {
    function checkHash() {
      if (window.location.hash === "#about") {
        setIsExpanded(true);
      }
    }
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-6xl px-6 py-16 text-center">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(5,150,105,0.1),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.12),rgba(255,255,255,0))]"
        aria-hidden
      />

      {/* ── Always-visible intro ─────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            Who We Are
          </div>
        </div>

        <h2 className="gradient-text-em text-[clamp(2rem,5vw,3.2rem)] font-bold leading-[1.1] tracking-tight">
          Helping Families Choose With Confidence
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-[1.05rem] leading-relaxed text-slate-500 dark:text-slate-400">
          We are an independent consultancy taking the fear and confusion out of NEET counselling.
          We provide honest information, ethical guidance, and realistic options so you can make
          informed decisions before committing a single rupee.
        </p>

        <p className="mx-auto mt-4 max-w-xl text-sm text-slate-400 dark:text-slate-500">
          Learn how we protect families from admission scams.
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setIsExpanded((e) => !e)}
            aria-expanded={isExpanded}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/10 bg-slate-100/70 dark:bg-white/5 px-6 py-3 text-sm font-semibold text-slate-600 dark:text-slate-300 backdrop-blur-md transition-all duration-200 hover:border-slate-400 dark:hover:border-white/20 hover:bg-slate-200/60 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
          >
            Learn More About Medical Safar
            <motion.span
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </button>
        </div>
      </motion.div>

      {/* ── Collapsible detail — bento grid + company details ────────────── */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="about-detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ overflow: "hidden" }}
          >
            <div className="pt-14 text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {DIFFERENCE_POINTS.map(({ icon: Icon, title, body }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.06 }}
                    className="bg-white/5 dark:bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 transition-all hover:bg-white/10 hover:-translate-y-1"
                  >
                    <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
                      <Icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" strokeWidth={1.6} />
                    </div>
                    <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
                    <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{body}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 dark:bg-white/5 backdrop-blur-xl p-8 sm:p-10">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Medical Safar</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
                  Independent MBBS &amp; Medical Admission Consultancy
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500 mb-1">Office</p>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        3rd Floor, No. 1 &amp; 2, RV Building, 3rd Cross, Geddalahalli Main Rd, Bengaluru - 560094
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500 mb-1">Email</p>
                      <a
                        href={CONTACT_MAILTO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                      >
                        info@medicalsafar.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500 mb-1">Phone</p>
                      <a
                        href={`tel:${CONTACT_PHONE_E164}`}
                        className="text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 transition-colors"
                      >
                        +91 91221 26891
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500 mb-1">Hours</p>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        Mon – Sat: 10:00 AM – 7:00 PM
                        <br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Target className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500 mb-1">Focus</p>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        NEET-UG counselling • MBBS • BDS • PG
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Map className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500 mb-1">Areas Served</p>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        All India — Bengaluru, Chennai, Coimbatore, Manipal &amp; beyond
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
