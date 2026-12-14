import Link from "next/link";

export const metadata = {
  title: "About | Iron Legends",
  description: "About the Iron Legends bodybuilding archive.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">Iron Legends</p>
      <h1 className="mt-4 text-5xl font-bold">ABOUT THE ARCHIVE</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        An editorial archive dedicated to bodybuilding athletes, training history, and the physiques that shaped the sport.
      </p>
      <Link href="/legends" className="mt-10 inline-flex underline">Explore the legends</Link>
    </main>
  );
}
