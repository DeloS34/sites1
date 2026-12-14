"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { Exercise, MuscleCategory } from "@/data/types";
import type { MusclePart } from "./MuscleScene";
import { useLanguage } from "@/lib/i18n/context";

const MuscleScene = dynamic(() => import("./MuscleScene"), {
  ssr: false,
  loading: () => <FallbackBody />,
});

const CATEGORY_PARTS: Record<MuscleCategory, MusclePart[]> = {
  Chest: ["chest"],
  Back: ["lats"],
  Shoulders: ["delts"],
  Biceps: ["biceps"],
  Triceps: ["triceps"],
  Forearms: ["forearms"],
  Legs: ["quads"],
  Abs: ["abs"],
  Traps: ["traps"],
};

const KEYWORD_PARTS: [RegExp, MusclePart][] = [
  [/pectoralis|chest/i, "chest"],
  [/latissimus|lat\b|lats/i, "lats"],
  [/deltoid/i, "delts"],
  [/biceps/i, "biceps"],
  [/triceps/i, "triceps"],
  [/forearm/i, "forearms"],
  [/quadriceps|quad/i, "quads"],
  [/hamstring/i, "hamstrings"],
  [/glute/i, "glutes"],
  [/calf|calves|gastrocnemius/i, "calves"],
  [/rectus abdominis|abdominal|core/i, "abs"],
  [/trapezius|trap\b/i, "traps"],
];

export function partsForMuscles(muscles: string[]): MusclePart[] {
  const found = new Set<MusclePart>();
  for (const muscle of muscles) {
    for (const [pattern, part] of KEYWORD_PARTS) {
      if (pattern.test(muscle)) found.add(part);
    }
  }
  return [...found];
}

export function Exercise3D({ exercise }: { exercise: Exercise }) {
  const { t } = useLanguage()¶»§q«^