"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Dna, Bot, ArrowRight } from "lucide-react";

// ---------------------------------------------------------------------------
// Tab definitions
// ---------------------------------------------------------------------------

const TABS = [
  { id: "predictor", label: "Predictor Engine",  icon: Zap  },
  { id: "tiebreaker",label: "Tie-Breaker AI",    icon: Dna  },
  { id: "counselor", label: "AI Counselor",      icon: Bot  },
] as const;

type TabId = typeof TABS[number]["id"];

// ---------------------------------------------------------------------------
// Framer Motion shared transition
// ---------------------------------------------------------------------------

const contentVariants = {
  enter:  { opacity: 0, y: 10, filter: "blur(3px)" },
  center: { opacity: 1, y: 0,  filter: "blur(0px)", transition: { duration: 0.35, ease: "easeOut" as const } },
  exit:   { opacity: 0, y: -8, filter: "blur(2px)", transition: { duration: 0.22, ease: "easeIn"  as const } },
};

// ---------------------------------------------------------------------------
// Panel 1 — Predictor Engine
// ---------------------------------------------------------------------------

function PredictorPanel() {
  const [shown, setShown] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShown(true), 350); return () => clearTimeout(t); }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full gap-5 px-6 py-4">
      {/* Input row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="w-full max-w-xs"
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500 mb-1.5">Your NEET Score</p>
        <div className="relative flex items-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.05] px-4 py-2.5">
          <span className="text-xl font-black text-slate-900 dark:text-white tabular-nums tracking-tight">712</span>
          <span className="ml-1 text-sm text-slate-400 dark:text-slate-500">/ 720</span>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] font-bold text-emerald-500 dark:text-emerald-400">Valid</span>
          </span>
        </div>
      </motion.div>

      {/* Arrow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25 }}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 shadow-[0_0_18px_rgba(16,185,129,0.55)]"
      >
        <ArrowRight className="h-3.5 w-3.5 text-white rotate-90" />
      </motion.div>

      {/* Rank hero card */}
      <AnimatePresence>
        {shown && (
          <motion.div
            key="rank"
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            animate={{ opacity: 1, scale: 1,    y: 0   }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xs rounded-2xl border border-emerald-500/20 bg-slate-900 dark:bg-[#0a1628] px-6 py-5 shadow-[0_0_32px_rgba(16,185,129,0.18)]"
          >
            <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Predicted All-India Rank</p>
            <p
              className="text-[3.5rem] font-black tabular-nums leading-none mb-1 bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #34d399 0%, #22d3ee 100%)" }}
            >
              #1
            </p>
            <p className="text-[11px] text-slate-400 font-medium">Top Rank Bracket (1 – 17)</p>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[9px] font-bold text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              High confidence
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Panel 2 — Tie-Breaker AI
// ---------------------------------------------------------------------------

const TB_LAYERS = [
  { label: "High Biology",   count: 28,  color: "#10b981", lightBg: "bg-emerald-50", lightBorder: "border-emerald-200", lightText: "text-emerald-700", priority: 1 },
  { label: "High Chemistry", count: 56,  color: "#06b6d4", lightBg: "bg-cyan-50",    lightBorder: "border-cyan-200",    lightText: "text-cyan-700",    priority: 2 },
  { label: "Lower Scores",   count: 76,  color: "#94a3b8", lightBg: "bg-slate-100",  lightBorder: "border-slate-200",  lightText: "text-slate-500",  priority: 3 },
];

function TieBreakerPanel() {
  return (
    <div className="flex flex-col justify-center h-full gap-3 px-5 py-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500 mb-1 text-center">Score: 716 · 160 tied students sorted by NTA priority</p>
      {TB_LAYERS.map((layer, i) => (
        <motion.div
          key={layer.label}
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.12, duration: 0.38, ease: "easeOut" }}
          className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${layer.lightBg} ${layer.lightBorder} dark:bg-transparent dark:border-white/[0.08]`}
          style={{ boxShadow: `0 0 14px ${layer.color}20` }}
        >
          {/* Mini dot cluster */}
          <div className="relative h-10 w-16 shrink-0">
            {Array.from({ length: Math.min(layer.count, 20) }, (_, j) => (
              <span
                key={j}
                className="absolute h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: layer.color,
                  opacity: 0.75,
                  left:  `${(j % 5) * 20 + 2}%`,
                  top:   `${Math.floor(j / 5) * 28 + 8}%`,
                }}
              />
            ))}
          </div>
          {/* Meta */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-black uppercase tracking-wider" style={{ color: layer.color }}>
                Priority {layer.priority}
              </span>
              <span className={`text-xs font-bold ${layer.lightText} dark:text-slate-300`}>{layer.label}</span>
            </div>
            <div className="mt-1 h-2 w-full rounded-full bg-slate-200 dark:bg-white/[0.06] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: layer.color }}
                initial={{ width: 0 }}
                animate={{ width: `${(layer.count / 160) * 100}%` }}
                transition={{ delay: i * 0.12 + 0.2, duration: 0.6, ease: "easeOut" }}
              />
            </div>
          </div>
          <span className="text-[10px] font-black tabular-nums text-slate-400 dark:text-slate-600 shrink-0">
            {layer.count}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Panel 3 — AI Counselor mini chat
// ---------------------------------------------------------------------------

const CHAT = [
  { role: "user",      text: "Which colleges can I get with AIR 850?" },
  { role: "assistant", text: "At AIR 850 you're a strong AIQ candidate. You're likely to get Maulana Azad Medical College (Delhi) under General AIQ — closing rank was ~850 in 2024. AFMC Pune is also within reach.", streaming: true },
];

function AIPanel() {
  const [visibleChars, setVisibleChars] = useState(0);
  const fullText = CHAT[1].text;

  useEffect(() => {
    setVisibleChars(0);
    const interval = setInterval(() => {
      setVisibleChars((v) => {
        if (v >= fullText.length) { clearInterval(interval); return v; }
        return v + 2;
      });
    }, 28);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-100 dark:border-white/[0.06] bg-slate-50 dark:bg-white/[0.03]">
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/25">
          <Bot className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
        </div>
        <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">Medical Safar AI Counselor</span>
        <span className="ml-auto flex items-center gap-1 text-[9px] text-emerald-600 dark:text-emerald-400 font-medium">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 flex flex-col justify-end gap-3 px-4 py-3 overflow-hidden">
        {/* User bubble */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="self-end max-w-[78%] rounded-2xl rounded-tr-sm bg-emerald-600 px-3.5 py-2.5 text-[11px] text-white leading-relaxed"
        >
          {CHAT[0].text}
        </motion.div>

        {/* AI bubble with streaming cursor */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25, duration: 0.3 }}
          className="self-start max-w-[85%] rounded-2xl rounded-tl-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 px-3.5 py-2.5 text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed"
        >
          {fullText.slice(0, visibleChars)}
          {visibleChars < fullText.length && (
            <span className="inline-block h-3 w-0.5 ml-0.5 align-middle bg-emerald-500 animate-pulse" />
          )}
        </motion.div>
      </div>

      {/* Input bar */}
      <div className="flex items-center gap-2 px-3 py-2.5 border-t border-slate-100 dark:border-white/[0.06]">
        <div className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 text-[10px] text-slate-400 dark:text-slate-600">
          Ask about counseling rounds…
        </div>
        <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shrink-0">
          <ArrowRight className="h-3 w-3 text-white" />
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------

export default function FeatureShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("predictor");

  // Auto-cycle every 5 seconds
  useEffect(() => {
    const ids = TABS.map((t) => t.id);
    const timer = setInterval(() => {
      setActiveTab((cur) => {
        const next = (ids.indexOf(cur) + 1) % ids.length;
        return ids[next];
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white/70 dark:bg-[#0c1122]/60 backdrop-blur-xl shadow-xl dark:shadow-2xl overflow-hidden"
      style={{ aspectRatio: "16/9" }}>

      {/* macOS chrome bar */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-200 dark:border-white/[0.06] bg-white/80 dark:bg-[#0c1122]/80 shrink-0">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />

        {/* Tab pills — centred in chrome bar */}
        <div className="mx-auto flex items-center gap-1 rounded-full bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.07] p-0.5">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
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

        {/* Right spacer to balance the traffic lights */}
        <div className="w-[3.5rem] shrink-0" />
      </div>

      {/* Content panels */}
      <div className="relative flex-1 overflow-hidden" style={{ height: "calc(100% - 44px)" }}>
        <AnimatePresence mode="wait">
          {activeTab === "predictor" && (
            <motion.div key="predictor" variants={contentVariants} initial="enter" animate="center" exit="exit"
              className="absolute inset-0">
              <PredictorPanel />
            </motion.div>
          )}
          {activeTab === "tiebreaker" && (
            <motion.div key="tiebreaker" variants={contentVariants} initial="enter" animate="center" exit="exit"
              className="absolute inset-0">
              <TieBreakerPanel />
            </motion.div>
          )}
          {activeTab === "counselor" && (
            <motion.div key="counselor" variants={contentVariants} initial="enter" animate="center" exit="exit"
              className="absolute inset-0 flex flex-col">
              <AIPanel />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Progress bar — shows time until auto-advance */}
      <AutoProgressBar activeTab={activeTab} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Progress bar sub-component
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
