import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/projects";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import {
  EditorialPortraitCard,
  LiveLocalClock,
  PrinciplesTabs,
} from "@/components/ui/ProfileInteractive";
import { FooterContact } from "@/components/sections/FooterContact";

export const metadata: Metadata = {
  title: "Profile",
  description: `Background, working philosophy, and design-engineering capabilities of ${SITE_CONFIG.name}.`,
};

const TIMELINE = [
  {
    period: "2024 — Present",
    role: "Independent Design Engineer",
    company: "[Placeholder: Advisory & Studio]",
    detail:
      "Partnering with product teams and founders to architect multi-brand design systems, interactive prototypes, and Next.js applications.",
  },
  {
    period: "2022 — 2024",
    role: "Senior UI / Frontend Engineer",
    company: "[Placeholder: SaaS Product Team]",
    detail:
      "Owned the core React component library, keyboard command architecture, and WCAG AA accessibility compliance.",
  },
  {
    period: "2020 — 2022",
    role: "Product Designer & Frontend Developer",
    company: "[Placeholder: Digital Product Studio]",
    detail:
      "Designed and shipped responsive web platforms, editorial launches, and motion prototypes from concept to deployment.",
  },
];

const TOOLKIT = [
  {
    category: "Design & Motion",
    items: ["Figma & Variables", "Interactive Prototyping", "Framer Motion", "SVG / Canvas"],
  },
  {
    category: "Frontend Stack",
    items: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Systems & Quality",
    items: ["Design Tokens", "WAI-ARIA / WCAG AA", "Core Web Vitals", "Component APIs"],
  },
];

export default function ProfilePage() {
  return (
    <>
      <div className="mx-auto max-w-5xl px-6 pb-12 pt-12 sm:pt-16">
        {/* Top Navigation Row */}
        <FadeIn>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs text-text-muted transition-colors hover:text-text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Index</span>
            </Link>

            <LiveLocalClock />
          </div>
        </FadeIn>

        {/* Main Editorial Split */}
        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Sticky Portrait Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <EditorialPortraitCard />
          </div>

          {/* Right Column: Narrative, Principles, Timeline */}
          <div className="space-y-12 lg:col-span-7">
            <FadeIn delay={0.05}>
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                Profile & Philosophy
              </span>
              <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-text-primary sm:text-5xl">
                A designer who writes production code—and an engineer who cares about{" "}
                <span className="italic text-accent">kerning and spring physics.</span>
              </h1>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-text-muted">
                <p>
                  I’m {SITE_CONFIG.name}, a design engineer based in {SITE_CONFIG.location}. I
                  work at the intersection of visual systems and frontend architecture,
                  helping product teams turn ambitious concepts into resilient, tactile
                  software.
                </p>
                <p>
                  Instead of treating design and engineering as separate relay legs, I
                  bridge both—establishing token pipelines in Figma and shipping the
                  corresponding accessible React primitives in TypeScript.
                </p>
              </div>
            </FadeIn>

            {/* Interactive Principles Switcher */}
            <FadeIn delay={0.1}>
              <PrinciplesTabs />
            </FadeIn>

            {/* Toolkit Matrix */}
            <FadeIn delay={0.14}>
              <div>
                <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
                  Core Toolkit
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {TOOLKIT.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-xl border border-border bg-surface p-4"
                    >
                      <h3 className="font-mono text-xs font-medium text-text-primary">
                        {group.category}
                      </h3>
                      <ul className="mt-3 space-y-1.5 font-mono text-xs text-text-muted">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Career Timeline */}
            <FadeIn delay={0.18}>
              <div>
                <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
                  Experience Timeline
                </h2>
                <div className="mt-4 divide-y divide-border border-y border-border">
                  {TIMELINE.map((item) => (
                    <div key={item.period} className="py-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-medium text-text-primary">
                          {item.role}{" "}
                          <span className="font-normal text-text-muted">
                            · {item.company}
                          </span>
                        </h3>
                        <span className="font-mono text-xs text-text-muted">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* CTA to Selected Work */}
            <FadeIn delay={0.2}>
              <div className="flex items-center justify-between rounded-xl border border-border bg-surface-elevated p-5">
                <div>
                  <div className="font-serif text-xl text-text-primary">
                    Want to see these principles in production?
                  </div>
                  <p className="text-xs text-text-muted">
                    Explore interactive case studies and architecture breakdowns.
                  </p>
                </div>
                <Link
                  href="/#work"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-text-primary px-4 py-2 font-mono text-xs font-medium text-bg transition-colors hover:bg-accent hover:text-white"
                >
                  <span>View Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      <FooterContact />
    </>
  );
}