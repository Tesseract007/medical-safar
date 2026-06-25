"use client";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

interface CollegeCard {
  name: string;
  location: string;
  type: "Government" | "Deemed" | "Private";
  seats: string;
  accent: string; // tailwind text colour class for the type badge
}

const COL_A: CollegeCard[] = [
  { name: "AIIMS New Delhi",             location: "New Delhi",   type: "Government", seats: "107 MBBS seats", accent: "text-emerald-600 dark:text-emerald-400" },
  { name: "MS Ramaiah Medical College",  location: "Bengaluru",   type: "Private",    seats: "150 MBBS seats", accent: "text-amber-600  dark:text-amber-400"   },
  { name: "Maulana Azad Med. College",   location: "New Delhi",   type: "Government", seats: "250 MBBS seats", accent: "text-emerald-600 dark:text-emerald-400" },
  { name: "St. John's Medical College",  location: "Bengaluru",   type: "Private",    seats: "100 MBBS seats", accent: "text-amber-600  dark:text-amber-400"   },
  { name: "JIPMER Puducherry",           location: "Puducherry",  type: "Government", seats: "150 MBBS seats", accent: "text-emerald-600 dark:text-emerald-400" },
];

const COL_B: CollegeCard[] = [
  { name: "Kasturba Medical College",    location: "Manipal",     type: "Deemed",     seats: "250 MBBS seats", accent: "text-violet-600  dark:text-violet-400"  },
  { name: "BMC & Research Institute",   location: "Bengaluru",   type: "Government", seats: "200 MBBS seats", accent: "text-emerald-600 dark:text-emerald-400" },
  { name: "Amrita School of Medicine",  location: "Kochi",       type: "Deemed",     seats: "100 MBBS seats", accent: "text-violet-600  dark:text-violet-400"  },
  { name: "Grant Medical College",      location: "Mumbai",      type: "Government", seats: "185 MBBS seats", accent: "text-emerald-600 dark:text-emerald-400" },
  { name: "Sri Ramachandra Med. Col.",  location: "Chennai",     type: "Deemed",     seats: "150 MBBS seats", accent: "text-violet-600  dark:text-violet-400"  },
];

const COL_C: CollegeCard[] = [
  { name: "AIIMS Jodhpur",              location: "Jodhpur",     type: "Government", seats: "100 MBBS seats", accent: "text-emerald-600 dark:text-emerald-400" },
  { name: "Seth GS Medical College",    location: "Mumbai",      type: "Government", seats: "180 MBBS seats", accent: "text-emerald-600 dark:text-emerald-400" },
  { name: "Christian Med. College",     location: "Vellore",     type: "Private",    seats: "100 MBBS seats", accent: "text-amber-600  dark:text-amber-400"   },
  { name: "AIIMS Bhopal",               location: "Bhopal",      type: "Government", seats: "100 MBBS seats", accent: "text-emerald-600 dark:text-emerald-400" },
  { name: "Manipal College of Med.",    location: "Manipal",     type: "Deemed",     seats: "150 MBBS seats", accent: "text-violet-600  dark:text-violet-400"  },
];

// ---------------------------------------------------------------------------
// Minimal SVG college icon — deterministic colour derived from name
// ---------------------------------------------------------------------------

function CollegeIcon({ name, type }: { name: string; type: CollegeCard["type"] }) {
  const fills: Record<CollegeCard["type"], string> = {
    Government: "#10b981",
    Deemed:     "#7c3aed",
    Private:    "#f59e0b",
  };
  const fill = fills[type];
  // Use first two chars as initials
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9 shrink-0" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill={fill} fillOpacity="0.12" />
      <rect x="0.5" y="0.5" width="39" height="39" rx="9.5" stroke={fill} strokeOpacity="0.25" />
      <text
        x="50%" y="54%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
        fill={fill}
      >
        {initials}
      </text>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Single card
// ---------------------------------------------------------------------------

function Card({ college }: { college: CollegeCard }) {
  return (
    <div className="
      rounded-2xl border border-slate-200 dark:border-white/[0.07]
      bg-white/80 dark:bg-white/[0.04]
      backdrop-blur-sm
      px-4 py-3.5
      flex items-center gap-3
      shadow-sm dark:shadow-none
      mb-3 shrink-0
    ">
      <CollegeIcon name={college.name} type={college.type} />
      <div className="min-w-0">
        <p className="text-[13px] font-semibold text-slate-900 dark:text-slate-100 leading-snug truncate">
          {college.name}
        </p>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 truncate">
          {college.location}
          <span className="mx-1.5 opacity-40">·</span>
          <span className={college.accent}>{college.type}</span>
        </p>
        <p className="text-[10px] text-slate-300 dark:text-slate-600 mt-0.5">{college.seats}</p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Single infinite column
// ---------------------------------------------------------------------------

/**
 * Duplicates the card list so the CSS loop can translate from 0 → -50%
 * and snap back seamlessly — the second copy fills exactly where the
 * first copy started, making the loop invisible to the eye.
 */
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
      className="relative mx-auto w-full max-w-6xl px-6 py-16 overflow-hidden"
    >
      {/* Section label */}
      <p className="text-center text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-600 mb-8">
        700+ Medical Colleges · Real Cutoff Data
      </p>

      {/*
        Marquee viewport.
        - overflow-hidden clips the columns
        - mask-image fades top/bottom 15% to background
        - pointer-events-none so it never traps clicks
      */}
      <div
        className="relative h-[420px] pointer-events-none select-none"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
          overflow: "hidden",
        }}
      >
        {/* Three columns at slightly different speeds for depth */}
        <div className="grid grid-cols-3 gap-4 h-full items-start">
          {/* Column A — base speed */}
          <MarqueeColumn cards={COL_A} animClass="marquee-col-a" />
          {/* Column B — 20 % slower → deeper parallax */}
          <MarqueeColumn cards={COL_B} animClass="marquee-col-b" />
          {/* Column C — 15 % faster → front-of-depth feel */}
          <MarqueeColumn cards={COL_C} animClass="marquee-col-c" />
        </div>
      </div>
    </section>
  );
}
