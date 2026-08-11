"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Search, MapPin, Building2, X, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

type Quota = "Govt" | "MCC" | "Mgmt" | "NRI";
type CollegeState = "Karnataka" | "Tamil Nadu" | "Maharashtra" | "Kerala";

interface CollegeData {
  name: string;
  city: string;
  state: CollegeState;
  establishedYear: number;
  quotas: Quota[];
  fees: Partial<Record<Quota, string>>; // annual, indicative
  imageUrl: string;
}

const GENERAL_IMAGE_URL =
  "https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=2940&auto=format&fit=crop";

const COLLEGES: CollegeData[] = [
  {
    name: "St. John's Medical College",
    city: "Bengaluru",
    state: "Karnataka",
    establishedYear: 1963,
    quotas: ["Govt", "Mgmt"],
    fees: { Govt: "₹60K/yr", Mgmt: "₹12L/yr" },
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2940&auto=format&fit=crop",
  },
  {
    name: "KMC Manipal",
    city: "Manipal",
    state: "Karnataka",
    establishedYear: 1953,
    quotas: ["MCC", "Mgmt", "NRI"],
    fees: { MCC: "₹10L/yr", Mgmt: "₹24L/yr", NRI: "₹65L/yr" },
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2940&auto=format&fit=crop",
  },
  {
    name: "Ramaiah Medical College",
    city: "Bengaluru",
    state: "Karnataka",
    establishedYear: 1979,
    quotas: ["MCC", "Mgmt", "NRI"],
    fees: { MCC: "₹9L/yr", Mgmt: "₹22L/yr", NRI: "₹58L/yr" },
    imageUrl: GENERAL_IMAGE_URL,
  },
  {
    name: "JSS Medical College",
    city: "Mysuru",
    state: "Karnataka",
    establishedYear: 1984,
    quotas: ["MCC", "Mgmt", "NRI"],
    fees: { MCC: "₹8.5L/yr", Mgmt: "₹20L/yr", NRI: "₹52L/yr" },
    imageUrl: GENERAL_IMAGE_URL,
  },
  {
    name: "CMC Vellore",
    city: "Vellore",
    state: "Tamil Nadu",
    establishedYear: 1900,
    quotas: ["Mgmt", "NRI"],
    fees: { Mgmt: "₹3L/yr", NRI: "₹18L/yr" },
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2866&auto=format&fit=crop",
  },
  {
    name: "Sri Ramachandra Medical College",
    city: "Chennai",
    state: "Tamil Nadu",
    establishedYear: 1985,
    quotas: ["MCC", "Mgmt", "NRI"],
    fees: { MCC: "₹11L/yr", Mgmt: "₹25L/yr", NRI: "₹60L/yr" },
    imageUrl: GENERAL_IMAGE_URL,
  },
  {
    name: "SRM Medical College",
    city: "Kattankulathur",
    state: "Tamil Nadu",
    establishedYear: 2013,
    quotas: ["Mgmt", "NRI"],
    fees: { Mgmt: "₹19L/yr", NRI: "₹48L/yr" },
    imageUrl: GENERAL_IMAGE_URL,
  },
  {
    name: "Grant Medical College",
    city: "Mumbai",
    state: "Maharashtra",
    establishedYear: 1845,
    quotas: ["Govt"],
    fees: { Govt: "₹85K/yr" },
    imageUrl: GENERAL_IMAGE_URL,
  },
  {
    name: "Seth GS Medical College",
    city: "Mumbai",
    state: "Maharashtra",
    establishedYear: 1925,
    quotas: ["Govt"],
    fees: { Govt: "₹80K/yr" },
    imageUrl: GENERAL_IMAGE_URL,
  },
  {
    name: "D Y Patil Medical College",
    city: "Pune",
    state: "Maharashtra",
    establishedYear: 1996,
    quotas: ["Mgmt", "NRI"],
    fees: { Mgmt: "₹21L/yr", NRI: "₹55L/yr" },
    imageUrl: GENERAL_IMAGE_URL,
  },
  {
    name: "Amrita School of Medicine",
    city: "Kochi",
    state: "Kerala",
    establishedYear: 2002,
    quotas: ["MCC", "Mgmt", "NRI"],
    fees: { MCC: "₹9.5L/yr", Mgmt: "₹23L/yr", NRI: "₹56L/yr" },
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2940&auto=format&fit=crop",
  },
];

const QUOTA_TABS: { label: string; value: Quota | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Govt / State", value: "Govt" },
  { label: "Deemed (MCC)", value: "MCC" },
  { label: "Management", value: "Mgmt" },
  { label: "NRI", value: "NRI" },
];

const STATE_PILLS: (CollegeState | "All States")[] = ["All States", "Karnataka", "Tamil Nadu", "Maharashtra"];

const QUOTA_BADGE_COLOR: Record<Quota, string> = {
  Govt: "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  MCC:  "border-cyan-500/25    bg-cyan-500/10    text-cyan-600 dark:text-cyan-400",
  Mgmt: "border-violet-500/25  bg-violet-500/10  text-violet-600 dark:text-violet-400",
  NRI:  "border-amber-500/25   bg-amber-500/10   text-amber-600 dark:text-amber-400",
};

const ALL_QUOTAS: Quota[] = ["Govt", "MCC", "Mgmt", "NRI"];

// ---------------------------------------------------------------------------
// Enquiry Drawer
// ---------------------------------------------------------------------------

function EnquiryDrawer({ college, onClose }: { college: CollegeData; onClose: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const isPhoneValid = /^[6-9]\d{9}$/.test(phone.trim());
  const isValid = name.trim().length >= 2 && isPhoneValid && consent;

  async function handleSubmit() {
    if (!isValid || loading) return;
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
          subject: `Enquiry for ${college.name}`,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error ?? "Could not submit. Please try again.");
      }

      setSuccess(true);
      setTimeout(onClose, 2_000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not submit. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex justify-end backdrop-blur-md bg-black/60"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="relative flex h-full w-full max-w-sm flex-col border-l border-emerald-500/15 bg-white dark:bg-[#0c1122] shadow-[0_0_60px_rgba(0,0,0,0.4)] overflow-y-auto"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="px-7 pt-9 pb-8 flex flex-col">
          <div className="mb-5 rounded-2xl bg-emerald-500/10 p-4 text-emerald-600 dark:text-emerald-400 self-start">
            <Building2 className="h-6 w-6" strokeWidth={2} />
          </div>

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-3 py-10 text-center"
              >
                <CheckCircle2 className="h-12 w-12 text-emerald-500" strokeWidth={1.5} />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Enquiry sent!</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
                  Our counsellor will reach out about {college.name} shortly.
                </p>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                  Enquire Now
                </h2>
                <p className="mt-1.5 mb-1 text-sm text-slate-500 dark:text-slate-400">
                  Share your details and we&apos;ll reach out about:
                </p>
                <p className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <Building2 className="h-3 w-3" />
                  {college.name}
                </p>

                <div className="flex flex-col gap-3.5 text-left">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="enquiry-name" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Full Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 outline-none focus:border-emerald-500/50 focus:bg-white dark:focus:bg-white/[0.07] focus:ring-2 focus:ring-emerald-500/15 transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="enquiry-phone" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Phone Number
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400 dark:text-slate-500">
                        +91
                      </span>
                      <input
                        id="enquiry-phone"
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
                    <label htmlFor="enquiry-email" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Email <span className="text-slate-400 dark:text-slate-600 font-normal">(optional)</span>
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 outline-none focus:border-emerald-500/50 focus:bg-white dark:focus:bg-white/[0.07] focus:ring-2 focus:ring-emerald-500/15 transition-all"
                    />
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
                    disabled={!isValid || loading}
                    className="mt-1 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 text-sm font-bold text-white transition-all duration-300 hover:bg-emerald-400 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(16,185,129,0.35)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send Enquiry"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// College card
// ---------------------------------------------------------------------------

function CollegeCard({ college, onEnquire }: { college: CollegeData; onEnquire: (c: CollegeData) => void }) {
  const initials = college.name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <SpotlightCard className="overflow-hidden flex flex-col">
        {/* Image banner — fixed height, rounded top, zooms subtly on card hover
            (SpotlightCard's root carries the `group` class this reacts to). */}
        <div className="relative h-48 w-full overflow-hidden rounded-t-2xl">
          <Image
            src={college.imageUrl}
            alt={`${college.name} campus`}
            fill
            style={{ objectFit: "cover" }}
            className="transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" aria-hidden />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/30 bg-black/30 backdrop-blur-sm px-2.5 py-1 text-[10px] font-bold text-white">
            <MapPin className="h-3 w-3" />
            {college.city}
          </span>
          <span className="absolute right-3 bottom-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-black/30 backdrop-blur-sm text-white/90">
            <span className="text-[10px] font-black tracking-tight">{initials}</span>
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-5">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">{college.name}</h3>
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Est. {college.establishedYear}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {college.quotas.map((q) => (
              <span
                key={q}
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${QUOTA_BADGE_COLOR[q]}`}
              >
                {q}
              </span>
            ))}
          </div>

          {/* 3-column fee grid — Govt / MCC / Mgmt / NRI, wraps to 2 rows */}
          <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-white/[0.03] p-3">
            {ALL_QUOTAS.map((q) => (
              <div key={q} className="flex flex-col items-center gap-0.5 text-center">
                <span className="text-[9px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-600">{q}</span>
                <span className={`text-[11px] font-bold tabular-nums ${college.fees[q] ? "text-slate-700 dark:text-slate-200" : "text-slate-300 dark:text-slate-700"}`}>
                  {college.fees[q] ?? "—"}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onEnquire(college)}
            className="mt-auto inline-flex h-10 w-full items-center justify-center rounded-xl bg-emerald-500 text-sm font-bold text-slate-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.35)]"
          >
            Enquire
          </button>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Main export — filterable explorer
// ---------------------------------------------------------------------------

export default function CollegeExplorer() {
  const [search, setSearch] = useState("");
  const [activeQuota, setActiveQuota] = useState<Quota | "All">("All");
  const [activeState, setActiveState] = useState<CollegeState | "All States">("All States");
  const [enquiryCollege, setEnquiryCollege] = useState<CollegeData | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return COLLEGES.filter((c) => {
      const matchesSearch = !q || c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q);
      const matchesQuota = activeQuota === "All" || c.quotas.includes(activeQuota);
      const matchesState = activeState === "All States" || c.state === activeState;
      return matchesSearch && matchesQuota && matchesState;
    });
  }, [search, activeQuota, activeState]);

  return (
    <>
      {/* Search bar */}
      <div className="relative mb-5 max-w-md mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by college name or city…"
          className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] pl-11 pr-4 py-3 text-sm font-medium text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 outline-none focus:border-emerald-500/50 focus:bg-white dark:focus:bg-white/[0.07] focus:ring-2 focus:ring-emerald-500/15 transition-all"
        />
      </div>

      {/* Quota tabs — horizontally scrollable on mobile */}
      <div className="mb-3 -mx-6 overflow-x-auto px-6 sm:mx-0 sm:overflow-visible sm:px-0">
        <div className="flex w-max gap-2 sm:w-full sm:flex-wrap sm:justify-center">
          {QUOTA_TABS.map(({ label, value }) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveQuota(value)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                activeQuota === value
                  ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shadow-[0_0_14px_rgba(16,185,129,0.12)]"
                  : "border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/20"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* State pills — horizontally scrollable on mobile */}
      <div className="mb-8 -mx-6 overflow-x-auto px-6 sm:mx-0 sm:overflow-visible sm:px-0">
        <div className="flex w-max gap-2 sm:w-full sm:flex-wrap sm:justify-center">
          {STATE_PILLS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setActiveState(s)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-all duration-200 ${
                activeState === s
                  ? "border-cyan-500/40 bg-cyan-500/15 text-cyan-600 dark:text-cyan-400"
                  : "border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/20"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Animated card grid */}
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((college) => (
            <CollegeCard key={college.name} college={college} onEnquire={setEnquiryCollege} />
          ))}
        </AnimatePresence>

        {/* Always-visible CTA card — fills the trailing grid slot */}
        <SpotlightCard className="flex flex-col items-center justify-center text-center p-6 h-full">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
            <Building2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" strokeWidth={1.5} />
          </div>
          <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-white">
            Explore 700+ More Colleges
          </h3>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Get complete fee structures, real cutoffs, and personalized admission guidance for all medical colleges across India.
          </p>
          <a
            href="https://wa.me/919110427826?text=Hi,%20I%20wanted%20counselling%20for%20Medical%20Colleges"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full max-w-[200px] items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_15px_rgba(37,211,102,0.2)]"
          >
            <MessageCircle className="h-4 w-4" />
            Contact Us on WhatsApp
          </a>
        </SpotlightCard>
      </motion.div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-200 dark:border-white/10 py-16 text-center">
          <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
            No colleges match your filters. Try a different search or quota.
          </p>
        </div>
      )}

      <p className="mt-8 text-center text-[11px] text-slate-400 dark:text-slate-600">
        Fees shown are indicative annual figures — final fee structure is confirmed by the respective college / counselling authority.
      </p>

      {/* Enquiry drawer */}
      <AnimatePresence>
        {enquiryCollege && (
          <EnquiryDrawer college={enquiryCollege} onClose={() => setEnquiryCollege(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
