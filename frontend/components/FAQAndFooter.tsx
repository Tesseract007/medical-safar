"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Phone, Mail, MapPin, MessageCircle } from "lucide-react";

// ---------------------------------------------------------------------------
// Global contact information — single source of truth for all Call /
// WhatsApp / Email / Address touch-points across the landing page.
// ---------------------------------------------------------------------------

export const CONTACT_PHONE_DISPLAY = "+91 9122126891";
export const CONTACT_PHONE_E164 = "+919122126891";
export const CONTACT_WHATSAPP_URL =
  "https://wa.me/919122126891?text=Hi!%20I%20am%20looking%20for%20premium%20NEET%20counseling.%20Can%20we%20connect%3F";
export const CONTACT_EMAIL = "info@medicalsafar.in";
export const CONTACT_MAILTO_URL =
  "mailto:info@medicalsafar.in?subject=NEET%20Counseling%20Inquiry&body=Hi%20Medical%20Safar%20Team%2C%0D%0A%0D%0AI%20am%20interested%20in%20premium%20NEET%20counseling.%20Please%20let%20me%20know%20how%20we%20can%20connect.%0D%0A%0D%0AThanks!";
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
  {
    q: "Do you guarantee an MBBS seat?",
    a: "No — and you should be cautious of anyone who does. Seats are allotted by KEA, MCC and the colleges strictly on NEET merit, category and the rules of each round. What we guarantee is honest guidance, accurate information and full support through registration, choice-filling and documentation.",
  },
  {
    q: "Is NEET-UG compulsory for all these colleges?",
    a: "Yes. A valid NEET-UG score is mandatory for every MBBS and BDS seat in India — government, private, deemed, management and NRI alike. There is no medical admission without NEET. We help you use that score in the right counselling route.",
  },
  {
    q: "When should we start the process?",
    a: "The moment your NEET result is out — ideally before. Domicile, income, caste and other certificates take time, and counselling windows are short. An early call helps you keep your documents and shortlist ready so you never miss a round.",
  },
  {
    q: "What's the difference between state, deemed and management seats?",
    a: "State (KEA) seats have the lowest fees and are mostly for Karnataka-domicile students. Deemed seats are filled by MCC and open to all states at higher fees. Management seats sit in between, allotted through the KEA agreement or college rounds. We break down the exact fee slab and eligibility for each college on its page.",
  },
  {
    q: "Are you affiliated with these colleges?",
    a: "No. Medical Safar is an independent counselling firm and is not officially affiliated with any college or university listed here. All names and logos belong to their respective institutions and are used for informational reference only.",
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
  const [visibleCount, setVisibleCount] = useState(4);

  const visibleFaqs = FAQS.slice(0, visibleCount);

  return (
    <div>
      <motion.div layout className="space-y-2">
        <AnimatePresence initial={false}>
          {visibleFaqs.map(({ q, a }, i) => (
            <motion.div
              key={q}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <FAQItem
                q={q}
                a={a}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex((prev) => (prev === i ? null : i))}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visibleCount < FAQS.length && (
        <button
          type="button"
          onClick={() => setVisibleCount((prev) => prev + 4)}
          className="bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium px-6 py-2 rounded-full transition-all mt-6 mx-auto block"
        >
          View More
        </button>
      )}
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
            href={CONTACT_MAILTO_URL}
            target="_blank"
            rel="noopener noreferrer"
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

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-2 text-slate-500 dark:text-slate-500">
          <Link href="/privacy" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
            Privacy Policy
          </Link>
          <span className="opacity-30">·</span>
          <Link href="/terms" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
            Terms &amp; Conditions
          </Link>
          <span className="opacity-30">·</span>
          <Link href="/disclaimer" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
            Disclaimer
          </Link>
        </div>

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
