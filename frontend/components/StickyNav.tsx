"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";

const NAV_ITEMS = [
  { id: "journey", label: "Journey" },
  { id: "platform", label: "Platform" },
  { id: "colleges", label: "Colleges" },
  { id: "quotas", label: "Quotas" },
  { id: "contact", label: "Counsel" },
] as const;

export default function StickyNav() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<string>(NAV_ITEMS[0].id);

  useMotionValueEvent(scrollY, "change", (y) => {
    const isAtBottom =
      window.innerHeight + y >= document.documentElement.scrollHeight - window.innerHeight;
    setVisible(y > 600 && !isAtBottom);
  });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const next = intersecting[0]?.target.id;
        if (next) setActive(next);
      },
      {
        rootMargin: "-28% 0px -58% 0px",
        threshold: [0, 0.12, 0.28, 0.5, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pointer-events-none fixed top-24 left-1/2 z-[90] -translate-x-1/2">
      <AnimatePresence>
        {visible && (
          <motion.nav
            aria-label="Page sections"
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex max-w-[calc(100vw-1.5rem)] items-center gap-2 overflow-x-auto rounded-full border border-slate-200/70 bg-white/80 p-1.5 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-black/40"
          >
            {NAV_ITEMS.map(({ id, label }) => {
              const isActive = active === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activePill"
                      className="absolute inset-0 rounded-full bg-emerald-500/20 shadow-[0_0_18px_rgba(16,185,129,0.28)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
