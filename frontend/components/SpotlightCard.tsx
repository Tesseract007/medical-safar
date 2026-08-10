"use client";

import type { ReactNode, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";

// ---------------------------------------------------------------------------
// SpotlightCard — Apple-style mouse-tracking liquid border effect
//
// Two layered radial gradients follow the cursor via spring-smoothed motion
// values: a soft wide spotlight behind the content, and a sharper, brighter
// gradient masked to only the card's 1px border ring (the "liquid border").
// ---------------------------------------------------------------------------

const SPRING_CONFIG = { stiffness: 300, damping: 30, mass: 0.5 };

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export default function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, SPRING_CONFIG);
  const springY = useSpring(mouseY, SPRING_CONFIG);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  // a) Soft background spotlight — wide, low-opacity glow behind the content.
  const backgroundSpotlight = useMotionTemplate`radial-gradient(600px circle at ${springX}px ${springY}px, rgba(16,185,129,0.1), transparent 80%)`;

  // b) Sharper border highlight — masked so only a 1px ring around the card
  // shows the gradient, giving the "liquid border" effect.
  const borderHighlight = useMotionTemplate`radial-gradient(250px circle at ${springX}px ${springY}px, rgba(16,185,129,0.4), transparent 70%)`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={{ scale: 1.01, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={`group glass glass-hover relative rounded-2xl border border-slate-200 dark:border-white/10 backdrop-blur-xl shadow-sm dark:shadow-none transition-colors duration-300 ${className}`}
    >
      {/* Soft background spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: backgroundSpotlight }}
        aria-hidden
      />

      {/* Sharper border highlight — masked to a 1px ring */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: borderHighlight,
          padding: 1,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
        aria-hidden
      />

      <div className="relative">{children}</div>
    </motion.div>
  );
}
