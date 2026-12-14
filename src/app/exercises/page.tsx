import Link from "next/link";

export const metadata = {
  title: "Exercises | Iron Legends",
  description: "Exercise library and movement guides.",
};

export default function ExercisesPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">Movement library</p>
      <h1 className="mt-4 text-5xl font-bold">EXERCISES</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        Explore the training archive and athlete profiles for movement history and technique context.
      </p>
      <Link href="/legends" className="mt-10 inline-flex underline">Explore athletes</Link>
    </main>
  );
}
