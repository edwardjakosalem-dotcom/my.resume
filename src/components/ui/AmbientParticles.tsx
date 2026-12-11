"use client";

import { motion, useReducedMotion } from "motion/react";

interface Particle {
  id: number;
  x: string;
  y: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  shape: "circle" | "cross" | "ring";
  opacity: number;
}

const PARTICLES: Particle[] = [
  { id: 1, x: "8%", y: "14%", size: 4, duration: 18, delay: 0, driftX: 24, driftY: -36, shape: "circle", opacity: 0.35 },
  { id: 2, x: "22%", y: "32%", size: 8, duration: 24, delay: 1.5, driftX: -28, driftY: -45, shape: "ring", opacity: 0.25 },
  { id: 3, x: "38%", y: "12%", size: 3, duration: 16, delay: 0.8, driftX: 18, driftY: 28, shape: "circle", opacity: 0.4 },
  { id: 4, x: "54%", y: "26%", size: 9, duration: 26, delay: 2.2, driftX: -22, driftY: -32, shape: "cross", opacity: 0.25 },
  { id: 5, x: "72%", y: "16%", size: 5, duration: 20, delay: 0.4, driftX: 30, driftY: -40, shape: "circle", opacity: 0.35 },
  { id: 6, x: "88%", y: "28%", size: 10, duration: 28, delay: 1.1, driftX: -32, driftY: 26, shape: "ring", opacity: 0.22 },
  { id: 7, x: "14%", y: "64%", size: 7, duration: 22, delay: 3.0, driftX: 26, driftY: -30, shape: "cross", opacity: 0.24 },
  { id: 8, x: "31%", y: "78%", size: 4, duration: 19, delay: 1.8, driftX: -18, driftY: -38, shape: "circle", opacity: 0.32 },
  { id: 9, x: "63%", y: "68%", size: 11, duration: 30, delay: 0.6, driftX: 22, driftY: -42, shape: "ring", opacity: 0.2 },
  { id: 10, x: "82%", y: "74%", size: 4, duration: 17, delay: 2.5, driftX: -25, driftY: -28, shape: "circle", opacity: 0.38 },
  { id: 11, x: "47%", y: "48%", size: 3, duration: 21, delay: 1.2, driftX: 16, driftY: -24, shape: "circle", opacity: 0.3 },
  { id: 12, x: "92%", y: "52%", size: 7, duration: 25, delay: 2.8, driftX: -20, driftY: -34, shape: "cross", opacity: 0.24 },
];

export function AmbientParticles() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle Classic Editorial Architectural Grid & Radial Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(200,90,50,0.06),transparent_60%)]" />

      <svg
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          {/* Classic Editorial Hairline Orbit */}
          <radialGradient id="particle-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Decorative Editorial Compass Arc (Top Right) */}
        <motion.g
          initial={{ rotate: 0 }}
          animate={prefersReducedMotion ? { rotate: 0 } : { rotate: 360 }}
          transition={{ duration: 140, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "85% 18%" }}
          className="text-border"
        >
          <circle
            cx="85%"
            cy="18%"
            r="220"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="3 7"
            opacity="0.65"
          />
          <circle
            cx="85%"
            cy="18%"
            r="140"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.45"
          />
        </motion.g>

        {/* Floating Vector Particles */}
        {PARTICLES.map((p) => (
          <motion.g
            key={p.id}
            initial={{ x: 0, y: 0, opacity: p.opacity }}
            animate={
              prefersReducedMotion
                ? { x: 0, y: 0, opacity: p.opacity }
                : {
                    x: [0, p.driftX, -p.driftX * 0.5, 0],
                    y: [0, p.driftY, p.driftY * 0.4, 0],
                    opacity: [p.opacity * 0.6, p.opacity, p.opacity * 0.7, p.opacity * 0.6],
                  }
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {p.shape === "circle" && (
              <circle
                cx={p.x}
                cy={p.y}
                r={p.size}
                fill="var(--accent)"
              />
            )}

            {p.shape === "ring" && (
              <circle
                cx={p.x}
                cy={p.y}
                r={p.size}
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="1"
              />
            )}

            {p.shape === "cross" && (
              <svg
                x={p.x}
                y={p.y}
                width={p.size * 2}
                height={p.size * 2}
                viewBox="0 0 12 12"
                className="overflow-visible text-accent"
              >
                <path
                  d="M6 1V11M1 6H11"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </motion.g>
        ))}
      </svg>
    </div>
  );
}