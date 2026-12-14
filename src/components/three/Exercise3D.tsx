"use client";

import type { Exercise } from "@/data/types";

export function Exercise3D({ exercise }: { exercise: Exercise }) {
  return (
    <div className="relative min-h-[360px] overflow-hidden border border-line bg-coal sm:min-h-[480px]" aria-label={`Exercise photo: ${exercise.name}`}>
      <img
        src="https://images.unsplash.com/photo-1639496908153-e89e77ea95f2?auto=format&fit=crop&w=1200&q=80"
        alt={`Athlete training in a gym — ${exercise.name}`}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-ink/20" />
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
        <p className="eyebrow text-red">MOVEMENT STUDY</p>
        <h3 className="mt-2 max-w-xl font-display text-4xl uppercase leading-none text-bone sm:text-5xl">{exercise.name}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-bone/70">{exercise.summary}</p>
      </div>
    </div>
  );
}
