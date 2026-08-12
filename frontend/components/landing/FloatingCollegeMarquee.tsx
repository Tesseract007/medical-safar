"use client";

import { useState } from "react";

// ---------------------------------------------------------------------------
// Data — logoUrl points at local transparent SVG assets (never broken CDN)
// ---------------------------------------------------------------------------

interface CollegeCard {
  name: string;
  location: string;
  type: "Government" | "Deemed" | "Private";
  seats: string;
  accent: string;
  logoUrl?: string;
}

const COL_A: CollegeCard[] = [
  {
    name: "AIIMS New Delhi",
    location: "New Delhi",
    type: "Government",
    seats: "107 MBBS seats",
    accent: "text-emerald-600 dark:text-emerald-400",
    logoUrl: "/assets/college-logos/aiims-delhi.svg",
  },
  {
    name: "MS Ramaiah Medical College",
    location: "Bengaluru",
    type: "Private",
    seats: "150 MBBS seats",
    accent: "text-amber-600  dark:text-amber-400",
    logoUrl: "/assets/college-logos/ramaiah.svg",
  },
  {
    name: "Maulana Azad Med. College",
    location: "New Delhi",
    type: "Government",
    seats: "250 MBBS seats",
    accent: "text-emerald-600 dark:text-emerald-400",
    logoUrl: "/assets/college-logos/mamc.svg",
  },
  {
    name: "St. John's Medical College",
    location: "Bengaluru",
    type: "Private",
    seats: "100 MBBS seats",
    accent: "text-amber-600  dark:text-amber-400",
    logoUrl: "/assets/college-logos/stjohns.svg",
  },
  {
    name: "JIPMER Puducherry",
    location: "Puducherry",
    type: "Government",
    seats: "150 MBBS seats",
    accent: "text-emerald-600 dark:text-emerald-400",
    logoUrl: "/assets/college-logos/jipmer.svg",
  },
];

const COL_B: CollegeCard[] = [
  {
    name: "Kasturba Medical College",
    location: "Manipal",
    type: "Deemed",
    seats: "250 MBBS seats",
    accent: "text-violet-600  dark:text-violet-400",
    logoUrl: "/assets/college-logos/kasturba.svg",
  },
  {
    name: "BMC & Research Institute",
    location: "Bengaluru",
    type: "Government",
    seats: "200 MBBS seats",
    accent: "text-emerald-600 dark:text-emerald-400",
    logoUrl: "/assets/college-logos/bmcri.svg",
  },
  {
    name: "Amrita School of Medicine",
    location: "Kochi",
    type: "Deemed",
    seats: "100 MBBS seats",
    accent: "text-violet-600  dark:text-violet-400",
    logoUrl: "/assets/college-logos/amrita.svg",
  },
  {
    name: "Grant Medical College",
    location: "Mumbai",
    type: "Government",
    seats: "185 MBBS seats",
    accent: "text-emerald-600 dark:text-emerald-400",
    logoUrl: "/assets/college-logos/grant.svg",
  },
  {
    name: "Sri Ramachandra Med. Col.",
    location: "Chennai",
    type: "Deemed",
    seats: "150 MBBS seats",
    accent: "text-violet-600  dark:text-violet-400",
    logoUrl: "/assets/college-logos/sri-ramachandra.svg",
  },
];

const COL_C: CollegeCard[] = [
  {
    name: "AIIMS Jodhpur",
    location: "Jodhpur",
    type: "Government",
    seats: "100 MBBS seats",
    accent: "text-emerald-600 dark:text-emerald-400",
    logoUrl: "/assets/college-logos/aiims-jodhpur.svg",
  },
  {
    name: "Seth GS Medical College",
    location: "Mumbai",
    type: "Government",
    seats: "180 MBBS seats",
    accent: "text-emerald-600 dark:text-emerald-400",
    logoUrl: "/assets/college-logos/seth-gs.svg",
  },
  {
    name: "Christian Med. College",
    location: "Vellore",
    type: "Private",
    seats: "100 MBBS seats",
    accent: "text-amber-600  dark:text-amber-400",
    logoUrl: "/assets/college-logos/cmc-vellore.svg",
  },
  {
    name: "AIIMS Bhopal",
    location: "Bhopal",
    type: "Government",
    seats: "100 MBBS seats",
    accent: "text-emerald-600 dark:text-emerald-400",
    logoUrl: "/assets/college-logos/aiims-bhopal.svg",
  },
  {
    name: "Manipal College of Med.",
    location: "Manipal",
    type: "Deemed",
    seats: "150 MBBS seats",
    accent: "text-violet-600  dark:text-violet-400",
    logoUrl: "/assets/college-logos/manipal.svg",
  },
];

// ---------------------------------------------------------------------------
// College mark — logo with monogram fallback
// ---------------------------------------------------------------------------

function Monogram({ name, type }: { name: string; type: CollegeCard["type"] }) {
  const fills: Record<CollegeCard["type"], string> = {
    Government: "#10b981",
    Deemed: "#7c3aed",
    Private: "#f59e0b",
  };
  const fill = fills[type];
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border"
      style={{
        backgroundColor: `${fill}14`,
        borderColor: `${fill}40`,
        color: fill,
      }}
      aria-hidden
    >
      <span className="text-[11px] font-black tracking-tight">{initials}</span>
    </div>
  );
}

function CollegeIcon({ college }: { college: CollegeCard }) {
  const [imgError, setImgError] = useState(false);

  if (college.logoUrl && !imgError) {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200/80 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={college.logoUrl}
          alt={`${college.name} Logo`}
          className="h-full w-full object-contain p-0.5"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return <Monogram name={college.name} type={college.type} />;
}

// ---------------------------------------------------------------------------
// Single card
// ---------------------------------------------------------------------------

function Card({ college }: { college: CollegeCard }) {
  return (
    <div
      className="
      mb-3 flex shrink-0 items-center gap-3
      rounded-2xl border border-slate-200 bg-white/80
      px-4 py-3.5 shadow-sm backdrop-blur-sm
      dark:border-white/[0.07] dark:bg-white/[0.04] dark:shadow-none
    "
    >
      <CollegeIcon college={college} />
      <div className="min-w-0">
        <p className="truncate text-[13px] font-semibold leading-snug text-slate-900 dark:text-slate-100">
          {college.name}
        </p>
        <p className="mt-0.5 truncate text-[11px] text-slate-400 dark:text-slate-500">
          {college.location}
          <span className="mx-1.5 opacity-40">·</span>
          <span className={college.accent}>{college.type}</span>
        </p>
        <p className="mt-0.5 text-[10px] text-slate-300 dark:text-slate-600">{college.seats}</p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Single infinite column
// ---------------------------------------------------------------------------

function MarqueeColumn({
  cards,
  animClass,
}: {
  cards: CollegeCard[];
  animClass: string;
}) {
  const doubled = [...cards, ...cards];
  return (
    <div className="flex flex-col overflow-hidden" style={{ maxHeight: "100%" }}>
      <div className={`flex flex-col ${animClass}`}>
        {doubled.map((c, i) => (
          <Card key={`${c.name}-${i}`} college={c} />
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------

export default function FloatingCollegeMarquee() {
  return (
    <section
      aria-label="Partner medical colleges"
      className="relative mx-auto w-full max-w-6xl overflow-hidden px-6 py-16"
    >
      <p className="mb-8 text-center text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-600">
        700+ Medical Colleges · Real Cutoff Data
      </p>

      <div
        className="pointer-events-none relative h-[420px] select-none"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
          overflow: "hidden",
        }}
      >
        <div className="grid h-full grid-cols-3 items-start gap-4">
          <MarqueeColumn cards={COL_A} animClass="marquee-col-a" />
          <MarqueeColumn cards={COL_B} animClass="marquee-col-b" />
          <MarqueeColumn cards={COL_C} animClass="marquee-col-c" />
        </div>
      </div>
    </section>
  );
}
