"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Phone, Mail, MapPin, MessageCircle } from "lucide-react";

// ---------------------------------------------------------------------------
// Global contact information — single source of truth for all Call /
// WhatsApp / Email / Address touch-points across the landing page.
// ---------------------------------------------------------------------------

export const CONTACT_PHONE_DISPLAY = "+91 9110427826";
export const CONTACT_PHONE_E164 = "+919110427826";
export const CONTACT_WHATSAPP_URL = "https://wa.me/919110427826";
export const CONTACT_EMAIL = "info@medicalsafar.in";
export const CONTACT_ADDRESS =
  "3rd Floor, No. 1 & 2, RV Building, 3rd Cross, Geddalahalli Main Rd, opposite Madina Masjid, Bengaluru, Karnataka 560094";

// ---------------------------------------------------------------------------
// FAQ data
// ---------------------------------------------------------------------------

const FAQS = [
  {
    q: "How accurate is the NEET Rank Predictor for 2026?",
    a: "Our predictor uses machine learning models trained on four consecutive years of real NEET examination data (2022–2025), including All-India rank distributions, score-to-rank conversion patterns, and year-on-year difficulty normalization. While no tool can guarantee a perfect rank prediction — since the final rank depends on the performance of all appearing candidates — our model consistently estimates within a narrow band for scores across all difficulty levels. We display a confidence indicator (High / Medium / Low) with each prediction so you can assess reliability for your specific score range.",
  },
  {
    q: "What is the difference between All India Quota (AIQ) and State Quota?",
    a: "All India Quota (AIQ) comprises 15% of MBBS/BDS seats in government medical colleges across India, plus 100% of seats in central institutions like AIIMS and JIPMER. These seats are filled through centralized MCC counseling and are open to candidates from any state. State Quota covers the remaining 85% of government college seats and is filled by each state's own counseling authority, typically giving preference to domicile residents.",
  },
  {
    q: "Can this tool predict my chances for government medical colleges?",
    a: "Yes. Medical Safar pulls verified closing rank data from official MCC and state counseling rounds to calculate your probability of admission at each government college. We classify colleges into three tiers based on your predicted rank relative to their historical cutoff: Dream (closing rank is below your rank — a stretch), Target (within ±500 ranks — competitive), and Safe (closing rank comfortably above your rank — high probability). These ratings are updated after each completed counseling cycle.",
  },
  {
    q: "Do you provide personalized counseling assistance?",
    a: "White Coat subscribers get access to our AI Counseling Assistant — a RAG-powered chatbot trained on official MCC counseling rules, state authority guidelines, and historical round data. It can answer nuanced questions about stray vacancy rounds, upgrade chances, reporting procedures, and branch-specific cutoffs. Expert counselors are also available directly on WhatsApp for one-on-one guidance.",
  },
];

// ---------------------------------------------------------------------------
// FAQ accordion — buttery-smooth height animation
// ---------------------------------------------------------------------------

function FAQItem({
  q,
  a,
  isOpen,
  onToggle,
}: {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="glass rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 backdrop-blur-xl shadow-sm dark:shadow-none transition-colors duration-300">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
      >
        <h3>{q}</h3>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="shrink-0"
        >
          <ChevronDown className="h-4 w-4 text-slate-400 dark:text-slate-500" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="px-6 pb-6 pt-0">
              <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-2">
      {FAQS.map(({ q, a }, i) => (
        <FAQItem
          key={q}
          q={q}
          a={a}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex((prev) => (prev === i ? null : i))}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Footer — locked-down global contact info, dark ambient glow
// ---------------------------------------------------------------------------

export function SiteFooter() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-slate-200 dark:border-white/[0.06] bg-[var(--background)] py-14 text-center text-xs text-slate-500 dark:text-slate-500 transition-colors duration-300">
      {/* Ambient background glow — subtle in light mode, richer in dark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-72 w-[32rem] rounded-full bg-emerald-500/[0.06] dark:bg-emerald-500/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto flex max-w-xl flex-col items-center gap-4 px-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`tel:${CONTACT_PHONE_E164}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-3.5 py-1.5 font-semibold text-slate-600 dark:text-slate-300 hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <Phone className="h-3 w-3" />
            {CONTACT_PHONE_DISPLAY}
          </a>
          <a
            href={CONTACT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-3.5 py-1.5 font-semibold text-slate-600 dark:text-slate-300 hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <MessageCircle className="h-3 w-3" />
            WhatsApp
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-3.5 py-1.5 font-semibold text-slate-600 dark:text-slate-300 hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <Mail className="h-3 w-3" />
            {CONTACT_EMAIL}
          </a>
        </div>

        <p className="inline-flex items-start gap-1.5 max-w-md text-center leading-relaxed text-slate-500 dark:text-slate-500">
          <MapPin className="h-3 w-3 shrink-0 mt-0.5" />
          {CONTACT_ADDRESS}
        </p>

        <div className="pt-2 text-slate-500 dark:text-slate-500">
          © 2026 Medical Safar. All rights reserved.
          <span className="mx-3 opacity-30">·</span>
          <a href="https://www.medicalsafar.com" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
            medicalsafar.com
          </a>
        </div>
      </div>
    </footer>
  );
}
