import { athleteById, athletes } from "@/data/athletes";
import { exercises } from "@/data/exercises";
import { programById } from "@/data/programs";
import { SPLIT_LABELS, type Exercise, type Level, type MuscleCategory, type Split } from "@/data/types";
import {
  GOAL_LABELS,
  MAX_DAYS,
  MIN_DAYS,
  type Access,
  type BuilderDay,
  type BuilderExercise,
  type BuilderInput,
  type BuilderProgram,
  type Goal,
} from "./types";

const ALL_MUSCLES: MuscleCategory[] = [
  "Chest",
  "Back",
  "Shoulders",
  "Biceps",
  "Triceps",
  "Forearms",
  "Legs",
  "Abs",
  "Traps",
];

type DaySlot = {
  categories: MuscleCategory[];
};

type DayTemplate = {
  title: string;
  slots: DaySlot[];
};

const ACCESS_ALLOWED: Record<Access, Set<Exercise["equipment"]>> = {
  "full-gym": new Set(["barbell", "dumbbell", "cable", "machine", "bodyweight", "kettlebell", "bands", "ez-bar", "plate"]),
  "free-weights": new Set(["barbell", "dumbbell", "bodyweight", "kettlebell", "ez-bar", "plate"]),
  home: new Set(["dumbbell", "bodyweight", "bands"]),
  bodyweight: new Set(["bodyweight"]),
};

const COMPOUND_PATTERNS = new Set([
  "bench-press",
  "incline-press",
  "push-up",
  "vertical-pull",
  "horizontal-pull",
  "row",
  "overhead-press",
  "dip",
  "squat",
  "hinge",
  "leg-press",
  "lunge",
  "carry",
  "shrug",
  "upright-row",
]);

const SLOT = (categories: MuscleCategory[]): DaySlot => ({ categories });

function repeatDays(base: DayTemplate[], count: number, cycle = true): DayTempla¶»§q«^