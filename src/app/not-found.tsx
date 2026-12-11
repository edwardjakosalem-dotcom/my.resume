import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-xs text-accent">404</span>
      <h1 className="mt-2 font-serif text-3xl text-text-primary">Page not found</h1>
      <p className="mt-2 text-sm text-text-muted">
        The case study or route you requested does not exist.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg border border-border bg-surface px-4 py-2 font-mono text-xs text-text-primary transition-colors hover:border-border-hover"
      >
        Return home
      </Link>
    </div>
  );
}
