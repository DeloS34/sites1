import Link from "next/link";

export default async function ExercisePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = slug.replace(/-/g, " ");
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">Movement library</p>
      <h1 className="mt-4 text-5xl font-bold capitalize">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">Exercise details are being restored.</p>
      <Link href="/exercises" className="mt-10 inline-flex underline">Back to exercises</Link>
    </main>
  );
}
