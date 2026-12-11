import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { PROJECTS, SITE_CONFIG } from "@/data/projects";
import { FadeIn } from "@/components/ui/MotionPrimitives";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.subtitle,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((project) => project.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article className="pb-24 pt-12 sm:pt-16">
      <div className="mx-auto max-w-4xl px-6">
        <FadeIn>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs text-text-muted transition-colors hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>
        </FadeIn>

        <FadeIn delay={0.05}>
          <header className="mt-8 border-b border-border pb-10">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-accent">
              <span>{project.clientType}</span>
              <span className="text-text-muted">·</span>
              <span className="text-text-muted">{project.year}</span>
            </div>

            <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-text-primary sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
              {project.subtitle}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-6 rounded-xl border border-border bg-surface p-5 sm:grid-cols-4">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Role
                </dt>
                <dd className="mt-1 text-xs font-medium text-text-primary">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Timeline
                </dt>
                <dd className="mt-1 text-xs font-medium text-text-primary">
                  {project.timeline}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Stack
                </dt>
                <dd className="mt-1 font-mono text-xs text-text-primary">
                  {project.stack.slice(0, 3).join(", ")}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Links
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-3 font-mono text-xs">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-accent hover:underline"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-text-primary hover:underline"
                    >
                      <Code2 className="h-3 w-3" aria-hidden="true" />
                      <span>Source</span>
                    </a>
                  ) : null}
                  {!project.liveUrl && !project.repoUrl ? (
                    <span className="text-text-muted">[Placeholder]</span>
                  ) : null}
                </dd>
              </div>
            </dl>
          </header>
        </FadeIn>

        <div className="mt-12 space-y-14">
          <FadeIn delay={0.1}>
            <section aria-labelledby="context-heading">
              <h2
                id="context-heading"
                className="font-mono text-xs uppercase tracking-wider text-accent"
              >
                01 / Context &amp; Problem
              </h2>
              <p className="mt-3 text-base leading-relaxed text-text-primary/90">
                {project.caseStudy.contextAndProblem}
              </p>
            </section>
          </FadeIn>

          <FadeIn delay={0.12}>
            <section aria-labelledby="architecture-heading">
              <h2
                id="architecture-heading"
                className="font-mono text-xs uppercase tracking-wider text-accent"
              >
                02 / Design &amp; Technical Architecture
              </h2>
              <ul className="mt-4 space-y-3 rounded-xl border border-border bg-surface p-6">
                {project.caseStudy.designAndArchitecture.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-text-muted"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span className="text-text-primary/90">{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((technology) => (
                  <span
                    key={technology}
                    className="rounded border border-border bg-bg px-2.5 py-1 font-mono text-xs text-text-muted"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </section>
          </FadeIn>

          <FadeIn delay={0.14}>
            <section aria-labelledby="highlights-heading">
              <h2
                id="highlights-heading"
                className="font-mono text-xs uppercase tracking-wider text-accent"
              >
                03 / Interactive &amp; UI Highlights
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.caseStudy.uiHighlights.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="rounded-xl border border-border bg-surface p-6"
                  >
                    <h3 className="font-mono text-sm font-medium text-text-primary">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </FadeIn>

          <FadeIn delay={0.16}>
            <section
              aria-labelledby="outcome-heading"
              className="rounded-xl border border-border bg-surface-elevated p-6 sm:p-8"
            >
              <h2
                id="outcome-heading"
                className="font-mono text-xs uppercase tracking-wider text-accent"
              >
                04 / Outcome
              </h2>
              <p className="mt-3 text-base leading-relaxed text-text-primary">
                {project.caseStudy.outcome}
              </p>
            </section>
          </FadeIn>
        </div>

        <FadeIn delay={0.18}>
          <nav aria-label="Next case study" className="mt-16 border-t border-border pt-12">
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-hover hover:bg-surface-elevated sm:flex-row sm:items-center sm:p-8"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                  Next Case Study
                </span>
                <div className="mt-1 font-serif text-2xl text-text-primary group-hover:text-accent">
                  {nextProject.title}
                </div>
                <p className="mt-1 text-sm text-text-muted">{nextProject.subtitle}</p>
              </div>
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-text-primary transition-transform group-hover:translate-x-1 group-hover:border-accent group-hover:text-accent">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>
          </nav>
        </FadeIn>

        <div className="mt-12 text-center font-mono text-xs text-text-muted">
          {SITE_CONFIG.name} · {SITE_CONFIG.location}
        </div>
      </div>
    </article>
  );
}
