export default function Loading() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center" role="status" aria-live="polite">
      <div className="container-frame">
        <div className="flex items-center gap-4">
          <span className="label text-red">Loading</span>
          <span className="h-px w-8 bg-line-strong" />
          <span className="eyebrow">Opening the archive</span>
        </div>
        <div className="mt-6 space-y-3" aria-hidden="true">
          <div className="h-10 w-[78%] animate-pulse bg-panel sm:h-16" />
          <div className="h-10 w-[56%] animate-pulse bg-panel sm:h-16" />
        </div>
        <p className="mt-6 text-[0.55rem] uppercase tracking-[0.18em] text-muted">Retrieving the record…</p>
      </div>
    </div>
  );
}
