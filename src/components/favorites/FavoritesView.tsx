"use client";

import Link from "next/link";
import { useState } from "react";
import { useFavoritesStore } from "@/lib/favorites";
import { athleteById } from "@/data/athletes";
import { programById } from "@/data/programs";
import { exerciseById } from "@/data/exercises";
import { AthleteCard } from "@/components/cards/AthleteCard";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { ExerciseCard } from "@/components/cards/ExerciseCard";
import { ArrowUpRight, HeartIcon } from "@/components/ui/Icons";

export function FavoritesView() {
  const hydrated = useFavoritesStore((state) => state.hydrated);
  const athleteIds = useFavoritesStore((state) => state.athletes);
  const programIds = useFavoritesStore((state) => state.programs);
  const exerciseIds = useFavoritesStore((state) => state.exercises);
  const clear = useFavoritesStore((state) => state.clear);
  const [confirming, setConfirming] = useState(false);

  const total = athleteIds.length + programIds.length + exerciseIds.length;
  const athletes = athleteIds.map((id) => athleteById.get(id)).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const programs = programIds.map((id) => programById.get(id)).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const exercises = exerciseIds.map((id) => exerciseById.get(id)).filter((item): item is NonNullable<typeof item> => Boolean(item));

  if (!hydrated) {
    return (
      <div className="section-space">
        <div c¶»§q«^