interface StatusPillProps {
  text: string;
}

export function StatusPill({ text }: StatusPillProps) {
  return (
    <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-text-muted">
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      <span className="max-w-[200px] truncate sm:max-w-none">{text}</span>
    </div>
  );
}
