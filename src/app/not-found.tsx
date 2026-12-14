import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-6 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">404 · Not found</p>
      <h1 className="mt-5 text-5xl font-bold">NOT IN THE ARCHIVE.</h1>
      <p className="mt-5 max-w-xl text-muted">This page could not be found. Return to the archive and continue exploring.</p>
      <Link href="/" className="mt-8 underline">Back to home</Link>
    </main>
  );
}
