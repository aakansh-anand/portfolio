/** A small line above a headline: spaced capitals behind a short bar. */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-muted-foreground">
      <span aria-hidden className="h-0.5 w-8 rounded-full bg-sky-500" />
      {children}
    </span>
  );
}
