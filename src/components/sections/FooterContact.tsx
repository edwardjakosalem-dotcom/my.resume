import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/projects";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function FooterContact() {
  return (
    <footer id="contact" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
            <span className="font-mono text-xs uppercase tracking-wider text-accent">
              03 / Contact
            </span>
            <h2 className="mt-3 max-w-xl font-serif text-3xl tracking-tight text-text-primary sm:text-4xl">
              Have a product, design system, or flagship interface to ship?
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-text-muted">
              Reach out with a brief overview of your team, timeline, and goals. I
              typically respond within one business day.
            </p>

            <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <CopyEmailButton email={SITE_CONFIG.email} />

              <div className="flex flex-wrap items-center gap-5">
                {SITE_CONFIG.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-text-muted transition-colors hover:text-text-primary"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 font-mono text-xs text-text-muted sm:flex-row">
          <div>
            © 2026 {SITE_CONFIG.name}. Built with Next.js, TypeScript & Tailwind CSS.
          </div>
          <div>
            {SITE_CONFIG.location} · {SITE_CONFIG.timezone}
          </div>
        </div>
      </div>
    </footer>
  );
}