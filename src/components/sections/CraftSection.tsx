import { FadeIn } from "@/components/ui/MotionPrimitives";
import { SITE_CONFIG } from "@/data/projects";

const CAPABILITIES = {
  design: [
    "Design systems and design tokens",
    "Interactive prototyping",
    "Information architecture",
    "Accessible interface design",
  ],
  engineering: [
    "React, Next.js, and TypeScript",
    "Reusable, accessible UI",
    "Motion and interaction design",
    "Responsive frontend implementation",
  ],
};

const EXPERIENCE = [
  {
    period: "[Placeholder: dates]",
    role: "[Placeholder: role]",
    company: "[Placeholder: company or independent practice]",
    summary: "[Placeholder: Describe your responsibilities and verified experience.]",
  },
  {
    period: "[Placeholder: dates]",
    role: "[Placeholder: role]",
    company: "[Placeholder: company]",
    summary: "[Placeholder: Add a concise, factual description of your work.]",
  },
  {
    period: "[Placeholder: dates]",
    role: "[Placeholder: role]",
    company: "[Placeholder: company]",
    summary: "[Placeholder: Add a concise, factual description of your work.]",
  },
];

export function CraftSection() {
  return (
    <section id="craft" className="scroll-mt-16 border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <span className="font-mono text-xs uppercase tracking-wider text-accent">
            02 / Craft &amp; Capabilities
          </span>
          <h2 className="mt-2 font-serif text-3xl tracking-tight text-text-primary sm:text-4xl">
            One workflow from wireframe to production pull request.
          </h2>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <FadeIn delay={0.05}>
            <div className="h-full rounded-xl border border-border bg-surface p-6 sm:p-8">
              <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                <h3 className="font-mono text-sm font-medium text-text-primary">
                  Design &amp; Interaction
                </h3>
                <span className="font-mono text-xs text-text-muted">Figma / Tokens</span>
              </div>
              <ul className="space-y-3 text-sm text-text-muted">
                {CAPABILITIES.design.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="h-full rounded-xl border border-border bg-surface p-6 sm:p-8">
              <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                <h3 className="font-mono text-sm font-medium text-text-primary">
                  Frontend Architecture
                </h3>
                <span className="font-mono text-xs text-text-muted">React / Next.js</span>
              </div>
              <ul className="space-y-3 text-sm text-text-muted">
                {CAPABILITIES.engineering.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted">
              Background
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Based in {SITE_CONFIG.location} ({SITE_CONFIG.timezone}). I’m
              interested in thoughtful collaboration with product teams and
              design-led startups.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              [Placeholder] Add a short note about your background, working
              style, and the kinds of projects you enjoy.
            </p>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted">
              Experience
            </h3>
            <div className="mt-3 divide-y divide-border border-y border-border">
              {EXPERIENCE.map((item, index) => (
                <div
                  key={`${item.period}-${index}`}
                  className="py-4 first:pt-3 last:pb-3 sm:grid sm:grid-cols-12 sm:gap-4"
                >
                  <div className="font-mono text-xs text-text-muted sm:col-span-4">
                    {item.period}
                  </div>
                  <div className="mt-1 sm:col-span-8 sm:mt-0">
                    <div className="text-sm font-medium text-text-primary">
                      {item.role}{" "}
                      <span className="font-normal text-text-muted">· {item.company}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-text-muted">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
