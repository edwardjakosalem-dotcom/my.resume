"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

/**
 * Interactive tactile preview stage tailored per project archetype.
 * Harmonized with the warm editorial alabaster & ink aesthetic.
 */
function InteractiveStage({ type }: { type: Project["previewComponentType"] }) {
  switch (type) {
    case "tokens":
      return (
        <div className="flex h-full w-full flex-col justify-between p-5 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-border/80 pb-3 text-text-muted">
            <span>tokens.semantic.json</span>
            <span className="rounded bg-accent/10 px-1.5 py-0.5 text-[10px] font-medium text-accent">
              WCAG AA
            </span>
          </div>
          <div className="my-auto grid grid-cols-3 gap-2.5 py-3">
            {[
              { token: "--bg-paper", hex: "#F8F6F1" },
              { token: "--ink-primary", hex: "#161615" },
              { token: "--accent", hex: "#B84423" },
            ].map((item) => (
              <div
                key={item.token}
                className="rounded-md border border-border bg-surface p-2.5 shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5"
              >
                <div
                  className="mb-2 h-6 w-full rounded border border-border"
                  style={{ backgroundColor: item.hex }}
                />
                <div className="truncate text-[10px] text-text-primary">{item.token}</div>
                <div className="text-[10px] text-text-muted">{item.hex}</div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] text-text-muted">
            <span>Figma Variables → CSS</span>
            <span className="text-text-primary">0ms runtime</span>
          </div>
        </div>
      );

    case "motion-canvas":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-subtle-grid bg-[size:16px_16px] p-5">
          <div className="relative flex items-center gap-6">
            <div className="rounded-lg border border-border bg-surface px-3.5 py-2.5 font-mono text-xs shadow-sm transition-transform duration-300 group-hover:-translate-x-1">
              <div className="text-[10px] text-text-muted">Node A</div>
              <div className="text-text-primary">Spring(k=280)</div>
            </div>
            <div className="h-[1px] w-10 bg-gradient-to-r from-border-hover to-accent" />
            <div className="rounded-lg border border-accent/40 bg-surface px-3.5 py-2.5 font-mono text-xs shadow-sm transition-transform duration-300 group-hover:translate-x-1">
              <div className="text-[10px] text-accent">Synced</div>
              <div className="text-text-primary">16.6ms frame</div>
            </div>
          </div>
        </div>
      );

    case "command-palette":
      return (
        <div className="flex h-full w-full flex-col justify-center p-5 font-mono text-xs">
          <div className="rounded-lg border border-border bg-surface p-3 shadow-sm transition-transform duration-300 group-hover:scale-[1.01]">
            <div className="flex items-center justify-between border-b border-border pb-2 text-text-muted">
              <span>&gt; triage status:pending</span>
              <kbd className="rounded border border-border bg-bg px-1.5 py-0.5 text-[10px] text-text-primary">
                ⌘K
              </kbd>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between rounded bg-surface-elevated px-2.5 py-1.5 text-text-primary">
                <span>Approve batch #409</span>
                <span className="text-[10px] font-medium text-accent">↵ Enter</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1 text-text-muted">
                <span>Assign reviewer</span>
                <span className="text-[10px]">⌘R</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "analytics":
      return (
        <div className="flex h-full w-full flex-col justify-between p-5 font-mono text-xs">
          <div className="flex items-center justify-between">
            <span className="text-text-muted">p99 Latency</span>
            <span className="tabular-nums font-medium text-accent">24.8ms (-18%)</span>
          </div>
          <div className="my-auto flex h-24 items-end gap-1.5 pt-4" aria-hidden="true">
            {[38, 52, 44, 68, 92, 60, 48, 35, 30, 28, 32, 24].map((height, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-border-hover transition-all duration-300 group-hover:bg-accent/80"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-text-muted tabular-nums">
            <span>00:00 UTC</span>
            <span>06:00 UTC</span>
            <span>12:00 UTC</span>
          </div>
        </div>
      );
  }
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col justify-between rounded-xl border border-border bg-surface transition-all duration-200 hover:border-border-hover hover:bg-surface-elevated/50 hover:shadow-sm"
    >
      <div>
        {/* Tactile Preview Window */}
        <div className="relative h-52 w-full overflow-hidden rounded-t-xl border-b border-border bg-bg/70">
          <InteractiveStage type={project.previewComponentType} />
        </div>

        {/* Content Body */}
        <div className="p-6">
          <div className="mb-3 flex items-center justify-between gap-2 text-xs font-mono text-text-muted">
            <span>{project.role}</span>
            <span>{project.year}</span>
          </div>

          <h3 className="font-serif text-2xl tracking-tight text-text-primary">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 focus:outline-none"
            >
              <span className="absolute inset-0 rounded-xl" aria-hidden="true" />
              <span>{project.title}</span>
              <ArrowUpRight
                className="h-4 w-4 text-text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
            {project.subtitle}
          </p>

          <p className="mt-4 border-l-2 border-border pl-3 text-xs leading-relaxed text-text-primary/90">
            {project.outcomeSummary}
          </p>
        </div>
      </div>

      {/* Discipline Tags */}
      <div className="flex flex-wrap gap-1.5 px-6 pb-6 pt-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}