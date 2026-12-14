"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">Something went wrong</p>
      <h1 className="mt-4 text-4xl font-bold">THE ARCHIVE HIT A SETBACK.</h1>
      <p className="mt-4 text-muted">Try loading this page again.</p>
      <button onClick={() => reset()} className="mt-8 border px-6 py-3">Try again</button>
    </main>
  );
}
