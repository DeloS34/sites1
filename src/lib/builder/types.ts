import type { Level, MuscleCategory, Split } from "@/data/types";

export const GOALS = ["mass", "strength", "aesthetic"] as const;
export type Goal = (typeof GOALS)[number];

export const GOAL_LABELS: Record<Goal, string> = {
  mass: "Mass",
  strength: "Strength",
  aesthetic: "Aesthetic",
};

export const GOAL_DESCRIPTIONS: Record<Goal, string> = {
  mass: "More weekly working sets, compound-led sessions, and a controlled surplus of volume.",
  strength: "Lower reps on the main lifts, longer rests, and fewer distractions per session.",
  aesthetic: "Shape and proportion first: shoulder width, back detail, waist control, and clean lines.",
};

export const ACCESS_OPTIONS = ["full-gym", "free-weights", "home", "bodyweight"] as const;
export type Access = (typeof ACCESS_OPTIONS)[number];

export const ACCESS_LABELS: Record<Access, string> = {
  "full-gym": "Full gym",
  "free-weights": "Free weights",
  home: "Home setup",
  bodyweight: "Bodyweight only",
};

export const ACCESS_DESCRIPTIONS: Record<Access, string> = {
  "full-gym": "Barbells, dumbbells, cables, machines, and benches.",
  "free-weights": "Barbells, dumbbells, EZ bars, plates, and your bodyweight.",
  home: "Dumbbells, bands, a bench if you have one, and bodyweight.",
  bodyweight: "No load required. Pull-up bar and floor space recommended.",
};

export type BuilderExercise = {
  exerciseId: string;
  sets: string;
  reps: string;
  rest: string;
};

export type BuilderDay = {
  id: string;
  title: string;
  ¶»§q«^