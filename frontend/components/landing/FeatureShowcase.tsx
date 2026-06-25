"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion";
import { Zap, Dna, Bot, ArrowRight } from "lucide-react";

// ---------------------------------------------------------------------------
// Tabs
// ---------------------------------------------------------------------------

const TABS = [
  { id: "predictor",  label: "Predictor Engine", icon: Zap },
  { id: "tiebreaker", label: "Tie-Breaker AI",   icon: Dna },
  { id: "counselor",  label: "AI Counselor",      icon: Bot },
] as const;
type TabId = typeof TABS[number]["id"];

const contentVariants = {
  enter:  { opacity: 0, y: 10, filter: "blur(3px)" },
  center: { opacity: 1, y: 0,  filter: "blur(0px)", transition: { duration: 0.35, ease: "easeOut" as const } },
  exit:   { opacity: 0, y: -8, filter: "blur(2px)", transition: { duration: 0.22, ease: "easeIn"  as const } },
};

// ---------------------------------------------------------------------------
// Feature 1 — Rolling Rank Counter
// ---------------------------------------------------------------------------

/** Individual character settling with spring + blur clear */
const RANK_GRADIENT = "linear-gradient(135deg, #34d399 0%, #22d3ee 100%)";

function SettledChar({ ch, delay }: { ch: string; delay: number }) {
  // Each character owns its own bg-clip-text + backgroundImage.
  // Placing these on an `inline-flex` parent breaks the clip (no direct text
  // content to clip to). Per-character application fixes the vanishing bug.
  return (
    <motion.span
      className="inline-block bg-clip-text text-transparent"
      style={{ backgroundImage: RANK_GRADIENT }}
      initial={{ scale: 0.72, filter: "blur(10px)", y: 10 }}
      animate={{ scale: 1,    filter: "blur(0px)",  y: 0  }}
      transition={{ type: "spring", mass: 0.9, stiffness: 100, damping: 15, delay }}
    >
      {ch}
    </motion.span>
  );
}

function RollingRank({ target = 1, mountKey }: { target?: number; mountKey: number }) {
  const count = useMotionValue(72_347);
  const [displayVal, setDisplayVal] = useState(72_347);
  const [phase, setPhase] = useState<"rolling" | "settled">("rolling");

  useEffect(() => {
    // Reset on every mount / tab-switch
    const start = Math.floor(Math.random() * 60_000) + 45_000;
    count.set(start);
    setDisplayVal(start);
    setPhase("rolling");

    const unsub = count.on("change", (v) => setDisplayVal(Math.round(v)));

    const controls = animate(count, target, {
      duration: 1.15,
      ease: [0.1, 0.92, 0.28, 1] as unknown as "linear", // expo ease-out
    });

    const settleTimer = setTimeout(() => setPhase("settled"), 1_250);

    return () => {
      unsub();
      controls.stop();
      clearTimeout(settleTimer);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mountKey]);

  if (phase === "rolling") {
    return (
      <span
        className="text-[3.5rem] font-black tabular-nums leading-none bg-clip-text text-transparent"
        style={{ backgroundImage: RANK_GRADIENT, filter: "blur(0.8px)", transition: "filter 0.05s" }}
      >
        #{displayVal.toLocaleString("en-IN")}
      </span>
    );
  }

  // Settled — character-by-character spring reveal.
  // Plain <span> (not inline-flex) so bg-clip-text works on direct text in children.
  const chars = `#${target.toLocaleString("en-IN")}`.split("");
  return (
    <span className="text-[3.5rem] font-black tabular-nums leading-none">
      {chars.map((ch, i) => (
        <SettledChar key={i} ch={ch} delay={i * 0.05} />
      ))}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Panel 1 — Predictor Engine
// ---------------------------------------------------------------------------

function PredictorPanel({ mountKey }: { mountKey: number }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-5 px-6 py-4">
      {/* Score input */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.38 }}
        className="w-full max-w-xs"
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500 mb-1.5">
          Your NEET Score
        </p>
        <div className="relative flex items-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.05] px-4 py-2.5">
          <span className="text-xl font-black text-slate-900 dark:text-white tabular-nums tracking-tight">720</span>
          <span className="ml-1 text-sm text-slate-400 dark:text-slate-500">/ 720</span>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] font-bold text-emerald-500 dark:text-emerald-400">Valid</span>
          </span>
        </div>
      </motion.div>

      {/* Down arrow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.22 }}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 shadow-[0_0_18px_rgba(16,185,129,0.55)]"
      >
        <ArrowRight className="h-3.5 w-3.5 text-white rotate-90" />
      </motion.div>

      {/* Rank card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 16 }}
        animate={{ opacity: 1, scale: 1,    y: 0   }}
        transition={{ delay: 0.18, duration: 0.5, ease: [0.22, 1, 0.36, 1] as unknown as "linear" }}
        className="w-full max-w-xs rounded-2xl border border-emerald-500/20 bg-slate-900 dark:bg-[#0a1628] px-6 py-5 shadow-[0_0_32px_rgba(16,185,129,0.2)]"
      >
        <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">
          Predicted All-India Rank
        </p>

        <RollingRank target={1} mountKey={mountKey} />

        <p className="text-[11px] text-slate-400 font-medium mt-1 mb-3">
          Top Rank Bracket (1 – 17)
        </p>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[9px] font-bold text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          High confidence
        </div>
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Panel 2 — Tie-Breaker AI
// ---------------------------------------------------------------------------

const TB_LAYERS = [
  { label: "High Biology",   count: 28, color: "#10b981", priority: 1, lightText: "text-emerald-700", lightBg: "bg-emerald-50 border-emerald-200" },
  { label: "High Chemistry", count: 56, color: "#06b6d4", priority: 2, lightText: "text-cyan-700",    lightBg: "bg-cyan-50 border-cyan-200"       },
  { label: "Lower Scores",   count: 76, color: "#94a3b8", priority: 3, lightText: "text-slate-500",   lightBg: "bg-slate-100 border-slate-200"    },
];

function TieBreakerPanel() {
  return (
    <div className="flex flex-col justify-center h-full gap-3 px-5 py-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500 mb-1 text-center">
        Score: 716 · 160 tied students sorted by NTA priority
      </p>
      {TB_LAYERS.map((layer, i) => (
        <motion.div
          key={layer.label}
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.12, duration: 0.38, ease: "easeOut" }}
          className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${layer.lightBg} dark:bg-transparent dark:border-white/[0.08]`}
          style={{ boxShadow: `0 0 14px ${layer.color}1a` }}
        >
          {/* Mini dots */}
          <div className="relative h-10 w-16 shrink-0">
            {Array.from({ length: Math.min(layer.count, 20) }, (_, j) => (
              <span
                key={j}
                className="absolute h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: layer.color, opacity: 0.75, left: `${(j % 5) * 20 + 2}%`, top: `${Math.floor(j / 5) * 28 + 8}%` }}
              />
            ))}
          </div>
          {/* Meta */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[9px] font-black uppercase tracking-wider" style={{ color: layer.color }}>
                Priority {layer.priority}
              </span>
              <span className={`text-xs font-bold ${layer.lightText} dark:text-slate-300`}>{layer.label}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-white/[0.06] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: layer.color }}
                initial={{ width: 0 }}
                animate={{ width: `${(layer.count / 160) * 100}%` }}
                transition={{ delay: i * 0.12 + 0.2, duration: 0.6, ease: "easeOut" }}
              />
            </div>
          </div>
          <span className="text-[10px] font-black tabular-nums text-slate-400 dark:text-slate-600 shrink-0">{layer.count}</span>
        </motion.div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Panel 3 — AI Counselor with liquid glass border
// ---------------------------------------------------------------------------

const FULL_AI_TEXT =
  "At AIR 850 you're a strong AIQ candidate. Maulana Azad Medical College (Delhi) closing rank was ~850 in 2024. AFMC Pune is also within reach.";

function AIPanel({ isActive }: { isActive: boolean }) {
  const [visibleChars, setVisibleChars] = useState(0);
  const [streaming, setStreaming] = useState(false);

  useEffect(() => {
    setVisibleChars(0);
    setStreaming(false);
    const start = setTimeout(() => {
      setStreaming(true);
      const interval = setInterval(() => {
        setVisibleChars((v) => {
          if (v >= FULL_AI_TEXT.length) { clearInterval(interval); setStreaming(false); return v; }
          return v + 2;
        });
      }, 28);
      return () => clearInterval(interval);
    }, 500);
    return () => clearTimeout(start);
  }, [isActive]);

  return (
    /* Clean static chatbox — no rotating border in the preview */
    <div className="flex flex-col h-full px-5 py-4">
      <div className="flex-1 min-h-0 flex flex-col rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white/60 dark:bg-[#0a1220]/70 backdrop-blur-sm overflow-hidden shadow-sm dark:shadow-none">

        {/* Header */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-100 dark:border-white/[0.06] bg-slate-50/80 dark:bg-white/[0.03]">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/25">
            <Bot className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
          </div>
          <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">Medical Safar AI Counselor</span>
          <span className="ml-auto flex items-center gap-1 text-[9px] text-emerald-600 dark:text-emerald-400 font-medium">
            <span className={`h-1.5 w-1.5 rounded-full bg-emerald-500 ${streaming ? "animate-pulse" : ""}`} />
            {streaming ? "Typing…" : "Online"}
          </span>
        </div>

        {/* Messages */}
        <div className="flex-1 flex flex-col justify-end gap-3 px-4 py-3 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="self-end max-w-[78%] rounded-2xl rounded-tr-sm bg-emerald-600 px-3.5 py-2.5 text-[11px] text-white leading-relaxed"
          >
            Which colleges can I get with AIR 850?
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.3 }}
            className="self-start max-w-[85%] rounded-2xl rounded-tl-sm border border-slate-200/70 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.04] px-3.5 py-2.5 text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed"
          >
            {FULL_AI_TEXT.slice(0, visibleChars)}
            {streaming && (
              <span className="inline-block h-3 w-0.5 ml-0.5 align-middle bg-emerald-500 animate-pulse" />
            )}
          </motion.div>
        </div>

        {/* Input bar */}
        <div className="flex items-center gap-2 px-3 py-2.5 border-t border-slate-100 dark:border-white/[0.06]">
          <div className="flex-1 rounded-lg border border-slate-200 dark:border-white/[0.07] bg-white/60 dark:bg-white/[0.03] px-3 py-1.5 text-[10px] text-slate-400 dark:text-slate-600">
            Ask about counseling rounds…
          </div>
          <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shrink-0">
            <ArrowRight className="h-3 w-3 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Progress bar
// ---------------------------------------------------------------------------

function AutoProgressBar({ activeTab }: { activeTab: TabId }) {
  return (
    <div className="absolute bottom-0 inset-x-0 h-0.5 bg-slate-100 dark:bg-white/[0.04]" aria-hidden>
      <motion.div
        key={activeTab}
        className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-teal-500"
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ duration: 5, ease: "linear" }}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------

export default function FeatureShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("predictor");
  // Increment mountKey on every tab switch to reset panel animations
  const mountKeyRef = useRef(0);
  const [mountKey, setMountKey] = useState(0);

  function switchTab(id: TabId) {
    if (id === activeTab) return;
    mountKeyRef.current += 1;
    setMountKey(mountKeyRef.current);
    setActiveTab(id);
  }

  // Auto-cycle every 5 seconds
  useEffect(() => {
    const ids = TABS.map((t) => t.id);
    const timer = setInterval(() => {
      setActiveTab((cur) => {
        const next = ids[(ids.indexOf(cur) + 1) % ids.length];
        mountKeyRef.current += 1;
        setMountKey(mountKeyRef.current);
        return next;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="relative rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white/70 dark:bg-[#0c1122]/60 backdrop-blur-xl shadow-xl dark:shadow-2xl overflow-hidden"
      style={{ aspectRatio: "16/9" }}
    >
      {/* macOS chrome */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-200 dark:border-white/[0.06] bg-white/80 dark:bg-[#0c1122]/80 shrink-0">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />

        <div className="mx-auto flex items-center gap-1 rounded-full bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.07] p-0.5">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => switchTab(id)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-all duration-200 ${
                activeTab === id
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
              }`}
            >
              <Icon className="h-3 w-3 shrink-0" />
              {label}
            </button>
          ))}
        </div>

        <div className="w-[3.5rem] shrink-0" />
      </div>

      {/* Content */}
      <div className="relative overflow-hidden" style={{ height: "calc(100% - 44px)" }}>
        <AnimatePresence mode="wait">
          {activeTab === "predictor" && (
            <motion.div key={`predictor-${mountKey}`} variants={contentVariants} initial="enter" animate="center" exit="exit" className="absolute inset-0">
              <PredictorPanel mountKey={mountKey} />
            </motion.div>
          )}
          {activeTab === "tiebreaker" && (
            <motion.div key={`tiebreaker-${mountKey}`} variants={contentVariants} initial="enter" animate="center" exit="exit" className="absolute inset-0">
              <TieBreakerPanel />
            </motion.div>
          )}
          {activeTab === "counselor" && (
            <motion.div key={`counselor-${mountKey}`} variants={contentVariants} initial="enter" animate="center" exit="exit" className="absolute inset-0">
              <AIPanel isActive={activeTab === "counselor"} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AutoProgressBar activeTab={activeTab} />
    </div>
  );
}
