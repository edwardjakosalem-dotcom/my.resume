"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, MapPin, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/projects";

const PRINCIPLES = [
  {
    id: "craft",
    label: "01. Design as Code",
    title: "Prototyping in the real medium",
    body: "Static mockups hide edge cases—long strings, slow networks, keyboard focus order, and spring physics. I validate typography and motion directly in React so what gets approved is what ships.",
  },
  {
    id: "systems",
    label: "02. Token-First Systems",
    title: "Zero drift between Figma and Git",
    body: "Every color, spacing scale, and radius maps cleanly from semantic design tokens to CSS custom properties. Teams ship new features faster without accumulating one-off CSS overrides.",
  },
  {
    id: "access",
    label: "03. Inclusive by Default",
    title: "Motion with restraint, clarity under pressure",
    body: "Animations should clarify spatial hierarchy, never block input. Every interactive surface ships with WCAG AA contrast, full keyboard navigation, and reduced-motion fallbacks.",
  },
];

export function LiveLocalClock() {
  const [timeString, setTimeString] = useState<string>("");

  useEffect(() => {
    function updateClock() {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Manila",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      setTimeString(formatted);
    }
    updateClock();
    const interval = setInterval(updateClock, 30_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs text-text-muted">
      <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      <span className="tabular-nums text-text-primary">
        {timeString || "02:15 PM"}
      </span>
      <span>PHT (UTC+8)</span>
    </div>
  );
}

export function EditorialPortraitCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-4 shadow-sm transition-colors hover:border-border-hover"
    >
      {/* Portrait Container */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border bg-surface-elevated">
        <Image
          src="/images/profile.png"
          alt={`Portrait of ${SITE_CONFIG.name}`}
          fill
          sizes="(max-width: 1024px) 100vw, 400px"
          className="object-cover object-[35%_center] transition-transform duration-500 group-hover:scale-105"
        />

        {/* Bottom Caption Overlay */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between rounded-lg border border-border/90 bg-surface/95 px-3 py-2 backdrop-blur-sm">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-primary">
            <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
            {SITE_CONFIG.location}
          </span>
          <span className="font-mono text-[10px] text-text-muted">
            {SITE_CONFIG.role}
          </span>
        </div>
      </div>

      {/* Quick Metadata Strip */}
      <div className="mt-4 flex items-center justify-between px-1 font-mono text-xs text-text-muted">
        <span>Focus: UI Systems & Motion</span>
        <span className="text-accent">● Open</span>
      </div>
    </motion.div>
  );
}

export function PrinciplesTabs() {
  const [activeId, setActiveId] = useState(PRINCIPLES[0].id);
  const activePrinciple =
    PRINCIPLES.find((p) => p.id === activeId) || PRINCIPLES[0];

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Working Principles</span>
      </div>

      {/* Animated Tab Bar */}
      <div
        role="tablist"
        aria-label="Design Engineering Principles"
        className="mt-5 flex flex-wrap gap-2 border-b border-border pb-4"
      >
        {PRINCIPLES.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setActiveId(item.id)}
              className={`relative rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                isSelected
                  ? "text-bg"
                  : "text-text-muted hover:bg-surface-elevated hover:text-text-primary"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="activePrinciplePill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-text-primary"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Panel Content */}
      <div className="mt-6 min-h-[120px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePrinciple.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="font-serif text-2xl text-text-primary">
              {activePrinciple.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-text-muted sm:text-base">
              {activePrinciple.body}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}