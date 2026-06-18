"use client";

import { useEffect, useRef, useState } from "react";

// Medical / data symbols used during the scramble animation
const GLITCH_CHARS = ["∑", "∆", "Ω", "β", "μ", "+", "X", "0", "1", "Φ", "π", "λ"];

const TARGET = "WHITE COAT"; // exactly 10 chars (with space)

function randomGlyphAt(charIndex: number): string {
  // Space character stays as-is during animation to avoid layout shift
  if (TARGET[charIndex] === " ") return " ";
  return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
}

interface CipherBadgeProps {
  onClick?: () => void;
  className?: string;
}

export default function CipherBadge({ onClick, className = "" }: CipherBadgeProps) {
  const [displayed, setDisplayed] = useState(TARGET);
  const frameRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function runScramble() {
    const TOTAL_DURATION = 600;   // ms for the full scramble + reveal
    const FRAME_INTERVAL = 40;    // ms per glitch frame
    const REVEAL_STEP_MS = 55;    // ms between each letter snapping into place

    let frame = 0;
    const maxFrames = Math.floor((TOTAL_DURATION * 0.6) / FRAME_INTERVAL); // glitch phase
    let revealedCount = 0;

    // Phase 1: rapid full-string glitch
    frameRef.current = setInterval(() => {
      frame++;
      setDisplayed(
        TARGET.split("").map((_, i) => randomGlyphAt(i)).join("")
      );

      if (frame >= maxFrames) {
        clearInterval(frameRef.current!);
        frameRef.current = null;

        // Phase 2: reveal letters left-to-right, one per REVEAL_STEP_MS
        function revealNext() {
          revealedCount++;
          setDisplayed(
            TARGET.split("")
              .map((ch, i) => (i < revealedCount ? ch : randomGlyphAt(i)))
              .join("")
          );
          if (revealedCount < TARGET.length) {
            timeoutRef.current = setTimeout(revealNext, REVEAL_STEP_MS);
          }
        }
        revealNext();
      }
    }, FRAME_INTERVAL);
  }

  useEffect(() => {
    // Initial trigger: stagger slightly so it doesn't fire on first paint
    const init = setTimeout(runScramble, 800);

    // Repeat every 3.5s
    const repeat = setInterval(runScramble, 3500);

    return () => {
      clearTimeout(init);
      clearInterval(repeat);
      if (frameRef.current) clearInterval(frameRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold tracking-wider text-emerald-400 transition-all hover:bg-emerald-500/20 hover:border-emerald-400/40 hover:shadow-[0_0_12px_rgba(16,185,129,0.25)] focus:outline-none ${className}`}
      style={{ minWidth: "10ch" }}   // exactly 10 char-widths — prevents layout shift
    >
      {/* Glow dot */}
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
      {/* Fixed-width character-by-character render preserves layout during scramble */}
      <span className="inline-block" style={{ letterSpacing: "0.06em" }}>
        {displayed.split("").map((ch, i) => (
          <span
            key={i}
            className={ch !== TARGET[i] ? "text-teal-300" : "text-emerald-400"}
            style={{ display: "inline-block", width: "0.72em", textAlign: "center" }}
          >
            {ch}
          </span>
        ))}
      </span>
    </button>
  );
}
