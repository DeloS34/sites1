import Link from "next/link";

export const metadata = {
  title: "Program Builder | Iron Legends",
  description: "Build a training plan inspired by bodybuilding history.",
};

export default function BuilderPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">Training tools</p>
      <h1 className="mt-4 text-5xl font-bold">PROGRAM BUILDER</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        The program builder is being refreshed. Browse the training archive while this tool is prepared.
      </p>
      <Link href="/training" className="mt-10 inline-flex underline">Browse training</Link>
    </main>
  );
}
