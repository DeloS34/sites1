"use client";

import Link from "next/link";
import { athleteById } from "@/data/athletes";
import { exerciseById } from "@/data/exercises";
import { SPLIT_LABELS } from "@/data/types";
import { GOAL_LABELS, type BuilderProgram } from "@/lib/builder/types";
import { programExerciseCount, programMuscles } from "@/lib/builder/engine";
import { useLanguage } from "@/lib/i18n/context";

const GUIDANCE = [
  [
    "Warmup",
    "Warm-up before every session: 5â€“8 minutes of light cardio, then 1â€“2 progressively heavier warm-up sets of the first exercise. Stop any movement that causes sharp pain.",
  ],
  [
    "Progression",
    "When you complete the top of the rep range on every set, add the smallest available increment next session. Deload when performance drops for two sessions in a row.",
  ],
  [
    "Recovery",
    "Sleep, protein, and at least one rest day between sessions for the same muscle group matter more than adding sets. Soreness that alters your technique is a signal to adjust, not to push through.",
  ],
] as const;

export function ProgramDocument({ program }: { program: BuilderProgram }) {
  const { t } = useLanguage();
  const athlete = program.inspiredBy ? athleteById.get(program.inspiredBy) : undefined;
  const total = programExerciseCount(program);
  const muscles = programMuscles(program);

  return (
    <section className="section-space border-b border-line bg-coal">
      <div className="container-frame">
        <div className="grid gap-4 border-y bor¶»§q«^