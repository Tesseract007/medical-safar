"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
  radius: number;
  pulse: number;
}

interface ConstellationGridProps {
  /** Ambient mesh behind page content (default). Fullscreen includes opaque fill + title. */
  variant?: "ambient" | "fullscreen";
  className?: string;
}

export default function ConstellationGrid({
  variant = "ambient",
  className,
}: ConstellationGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDarkMode = !mounted || resolvedTheme !== "light";
  const isAmbient = variant === "ambient";

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

      const mouse = {
      x: -1000,
      y: -1000,
      prevX: -1000,
      prevY: -1000,
      vx: 0,
      vy: 0,
      radius: 190,
    };

    let nodes: Node[] = [];

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const initNodes = () => {
      nodes = [];
      const spacing = 64;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * spacing;
          const y = j * spacing;
          nodes.push({
            x,
            y,
            vx: 0,
            vy: 0,
            baseX: x,
            baseY: y,
            radius: Math.random() * 0.7 + 0.75,
            pulse: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleResize) : null;
    ro?.observe(container);

    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      mouse.vx = (mouse.x - mouse.prevX) / (dt * 1000 || 1);
      mouse.vy = (mouse.y - mouse.prevY) / (dt * 1000 || 1);
      mouse.prevX = mouse.x;
      mouse.prevY = mouse.y;

      const speed = Math.sqrt(mouse.vx * mouse.vx + mouse.vy * mouse.vy);

      // Barely-there palette — white/black hairlines + faint emerald proximity glow
      const bgColor = isDarkMode ? "#030712" : "#edf0f7";
      const nodeColor = isDarkMode ? "255, 255, 255" : "0, 0, 0";
      const accentColor = isDarkMode ? "16, 185, 129" : "5, 150, 105";
      const accentViolet = isDarkMode ? "139, 92, 246" : "124, 58, 237";

      if (isAmbient) {
        ctx.clearRect(0, 0, width, height);
      } else {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, width, height);
      }

      const SPRING_K = 14;
      const DAMPING = 0.88;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.pulse += dt * 1.6;

        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Soft cursor repulsion
        if (dist < mouse.radius && dist > 0) {
          const power = 1 - dist / mouse.radius;
          const force = power * (520 + speed * 55);
          const angle = Math.atan2(dy, dx);
          n.vx -= Math.cos(angle) * force * dt;
          n.vy -= Math.sin(angle) * force * dt;
        }

        n.vx += (n.baseX - n.x) * SPRING_K * dt;
        n.vy += (n.baseY - n.y) * SPRING_K * dt;
        n.vx *= DAMPING;
        n.vy *= DAMPING;
        n.x += n.vx * dt * 60;
        n.y += n.vy * dt * 60;
      }

      const MAX_CONN_DIST = 80;
      const MAX_CONN_DIST_SQ = MAX_CONN_DIST * MAX_CONN_DIST;
      // ~15–20% peak line visibility as background texture
      const lineMul = isDarkMode ? 0.2 : 0.15;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const ndx = n.x - n2.x;
          const ndy = n.y - n2.y;
          const distSq = ndx * ndx + ndy * ndy;

          if (distSq < MAX_CONN_DIST_SQ) {
            const nDist = Math.sqrt(distSq);
            const alpha = (1 - nDist / MAX_CONN_DIST) * lineMul;
            ctx.strokeStyle = `rgba(${nodeColor}, ${alpha})`;
            ctx.lineWidth = 0.55;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const proximity = dist < mouse.radius ? 1 - dist / mouse.radius : 0;

        const idleAlpha = (isDarkMode ? 0.18 : 0.14) + Math.sin(n.pulse) * 0.04;
        const nearAlpha = idleAlpha + proximity * (isDarkMode ? 0.55 : 0.42);

        ctx.fillStyle =
          proximity > 0.08
            ? `rgba(${accentColor}, ${nearAlpha})`
            : `rgba(${nodeColor}, ${idleAlpha})`;

        const currentRadius =
          n.radius * (1 + proximity * 1.15) + Math.sin(n.pulse) * 0.2;

        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(0.45, currentRadius), 0, Math.PI * 2);
        ctx.fill();

        // Soft emerald → violet cursor glow (clearly visible, not harsh)
        if (proximity > 0.12) {
          const glowR = 10 + proximity * 22;
          const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowR);
          glow.addColorStop(0, `rgba(${accentColor}, ${proximity * (isDarkMode ? 0.32 : 0.22)})`);
          glow.addColorStop(0.45, `rgba(${accentViolet}, ${proximity * (isDarkMode ? 0.14 : 0.1)})`);
          glow.addColorStop(1, `rgba(${accentViolet}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(n.x, n.y, glowR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      ro?.disconnect();
    };
  }, [isDarkMode, isAmbient]);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className={cn(
        "pointer-events-none relative z-0 overflow-hidden select-none",
        isAmbient ? "h-full w-full" : "h-screen w-full bg-[var(--background)]",
        className,
      )}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 block" />

      {!isAmbient && (
        <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-4 text-center mix-blend-difference text-white">
          <h1 className="font-mono text-6xl font-black uppercase leading-none tracking-tighter md:text-9xl">
            Constellation
          </h1>
          <p className="mt-4 max-w-lg font-mono text-xs opacity-70 md:text-sm">
            High-velocity dynamic mesh. Sweep your cursor quickly across the grid to unleash kinetic
            shockwaves.
          </p>
        </div>
      )}
    </div>
  );
}
