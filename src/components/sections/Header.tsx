"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/projects";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        {/* Left: Editorial Wordmark + Live Availability Badge */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="font-display text-2xl tracking-tight text-text-primary uppercase transition-opacity hover:opacity-80"
          >
            {SITE_CONFIG.name}
          </Link>

          <span className="hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-700 sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            {SITE_CONFIG.availability}
          </span>
        </div>

        {/* Right: Navigation Links & CTA */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-5 sm:gap-7"
        >
          <Link
            href="/#work"
            className="font-mono text-xs uppercase tracking-wider text-text-muted transition-colors hover:text-text-primary"
          >
            Work
          </Link>
          <Link
            href="/profile"
            className="font-mono text-xs uppercase tracking-wider text-text-muted transition-colors hover:text-text-primary"
          >
            Profile
          </Link>
          <Link
            href="/#contact"
            className="hidden font-mono text-xs uppercase tracking-wider text-text-muted transition-colors hover:text-text-primary sm:inline"
          >
            Contact
          </Link>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs font-medium text-text-primary transition-colors hover:border-border-hover hover:bg-surface-elevated"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>``
      </div>
    </header>
  );
}