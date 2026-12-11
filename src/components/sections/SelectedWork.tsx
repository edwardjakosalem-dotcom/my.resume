import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function SelectedWork() {
  const featuredProjects = PROJECTS.filter((project) => project.featured);

  return (
    <section id="work" className="scroll-mt-16 border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                01 / Selected Work
              </span>
              <h2 className="mt-2 font-serif text-3xl tracking-tight text-text-primary sm:text-4xl">
                Designed &amp; Shipped Systems
              </h2>
            </div>
            <p className="max-w-md text-sm text-text-muted">
              Illustrative previews for now. Replace each placeholder case
              study with real work and verified outcomes.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
