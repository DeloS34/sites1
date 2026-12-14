export const MUSCLE_CATEGORIES = [
  "Chest",
  "Back",
  "Shoulders",
  "Biceps",
  "Triceps",
  "Forearms",
  "Legs",
  "Abs",
  "Traps",
] as const;

export type MuscleCategory = (typeof MUSCLE_CATEGORIES)[number];

export const EQUIPMENT = [
  "barbell",
  "dumbbell",
  "cable",
  "machine",
  "bodyweight",
  "kettlebell",
  "bands",
  "ez-bar",
  "plate",
] as const;

export type Equipment = (typeof EQUIPMENT)[number];

export const EQUIPMENT_LABELS: Record<Equipment, string> = {
  barbell: "Barbell",
  dumbbell: "Dumbbell",
  cable: "Cable",
  machine: "Machine",
  bodyweight: "Bodyweight",
  kettlebell: "Kettlebell",
  bands: "Bands",
  "ez-bar": "EZ Bar",
  plate: "Plate",
};

export const LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;
export type Level = (typeof LEVELS)[number];

export const ERA_IDS = [
  "early-pioneers",
  "golden-era",
  "arnold-era",
  "mass-era",
  "modern",
  "influencer-era",
] as const;

export type EraId = (typeof ERA_IDS)[number];

export const ERA_LABELS: Record<EraId, string> = {
  "early-pioneers": "Early Pioneers",
  "golden-era": "Golden Era",
  "arnold-era": "Arnold Era",
  "mass-era": "The 1990s",
  modern: "Modern Era",
  "influencer-era": "Influencer Era",
};

export const SPLITS = [
  "push-pull-legs",
  "upper-lower",
  "bro-split",
  "arnold-split",
  "full-body",
  "hit",
  "powerbuilding",
] as const;

export type Split = (typeof SPLITS)[number];

export const SPLIT_LABELS: Record<Split, string> = {
  "push-pull-¶»§q«^