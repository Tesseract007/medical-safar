"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Deterministic star positions — no hydration mismatch
const STARS: { x: number; y: number; r: number; twinkleDuration: number }[] = [
  { x: 10, y: 9,  r: 1.2, twinkleDuration: 1.8 },
  { x: 22, y: 5,  r: 1.8, twinkleDuration: 2.4 },
  { x: 34, y: 14, r: 1.0, twinkleDuration: 1.3 },
  { x: 14, y: 19, r: 1.5, twinkleDuration: 2.1 },
  { x: 42, y: 8,  r: 1.0, twinkleDuration: 1.6 },
  { x: 28, y: 21, r: 0.8, twinkleDuration: 2.8 },
];

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];

export default function PremiumThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-8 w-14 rounded-full bg-white/[0.06] dark:bg-white/[0.06]" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 rounded-full"
    >
      {/* ── Track ──────────────────────────────────────────────────────── */}
      <motion.div
        className="relative h-8 w-14 rounded-full overflow-hidden"
        animate={{
          boxShadow: isDark
            ? "0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 2px rgba(0,0,0,0.5)"
            : "0 0 0 1px rgba(15,23,42,0.14), inset 0 1px 2px rgba(0,0,0,0.06)",
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Track background — night sky ↔ dawn gradient */}
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{
            background: isDark
              ? "linear-gradient(135deg, #090d1f 0%, #1a2744 100%)"
              : "linear-gradient(135deg, #fde8c8 0%, #bfdbfe 100%)",
          }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
        />

        {/* ── Twinkling stars — looping infinite ── */}
        {STARS.map((star, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{ left: star.x, top: star.y, width: star.r * 2, height: star.r * 2 }}
            animate={isDark
              ? {
                  opacity: [0.3, 1, 0.5, 1, 0.3],
                  scale:   [0.8, 1.1, 0.9, 1, 0.8],
                }
              : { opacity: 0, scale: 0 }
            }
            transition={isDark
              ? {
                  duration: star.twinkleDuration,
                  repeat: Infinity,
                  repeatType: "reverse" as const,
                  ease: "easeInOut",
                  delay: i * 0.15,
                }
              : { duration: 0.25, ease: "easeOut" }
            }
          />
        ))}

        {/* ── Dawn horizon glow — slides up from bottom in light mode ── */}
        <AnimatePresence>
          {!isDark && (
            <motion.div
              key="horizon"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute bottom-0 inset-x-0 h-3 rounded-b-full"
              style={{
                background: "linear-gradient(to top, rgba(251,146,60,0.55), transparent)",
              }}
            />
          )}
        </AnimatePresence>

        {/* ── Sliding Orb ── */}
        <motion.div
          className="absolute top-1 h-6 w-6 rounded-full"
          animate={{ x: isDark ? 2 : 30 }}
          transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.9 }}
        >
          {/* Orb body — moon (silver) ↔ sun (amber) */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{
              background: isDark
                ? "radial-gradient(circle at 38% 38%, #e2e8f0 0%, #8b9ab4 100%)"
                : "radial-gradient(circle at 38% 38%, #fef3c7 0%, #f59e0b 100%)",
              boxShadow: isDark
                ? "0 0 10px rgba(148,163,184,0.4), inset -3px -2px 5px rgba(0,0,20,0.35)"
                : "0 0 14px rgba(251,191,36,0.8), 0 0 28px rgba(251,191,36,0.35), inset 1px 1px 3px rgba(255,255,255,0.7)",
            }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
          />

          {/* ── Sun rays — spring pop on light mode, individual spring per ray ── */}
          <AnimatePresence>
            {!isDark && (
              <motion.div
                key="rays-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{ transform: "scale(2.2)" }}
              >
                {RAYS.map((angle, i) => (
                  <motion.div
                    key={angle}
                    className="absolute rounded-full bg-amber-300/75"
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    exit={{ scaleY: 0, opacity: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 15,
                      delay: i * 0.03,
                    }}
                    style={{
                      width: i % 2 === 0 ? 2 : 1.5,
                      height: i % 2 === 0 ? 4 : 3,
                      transformOrigin: "bottom center",
                      bottom: "50%",
                      left: "calc(50% - 1px)",
                      transform: `rotate(${angle}deg) translateY(-4px)`,
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Moon crescent cutout — dark mode only ── */}
          <AnimatePresence>
            {isDark && (
              <motion.div
                key="crescent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 65% 35%, transparent 45%, rgba(9,13,31,0.72) 55%)",
                }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Tooltip label */}
      <AnimatePresence mode="wait">
        <motion.span
          key={isDark ? "to-light" : "to-dark"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 pointer-events-none hidden sm:block"
        >
          {isDark ? "Light" : "Dark"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
