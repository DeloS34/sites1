import { chestAndBack } from "./exercises-chest-back";
import { shouldersAndArms } from "./exercises-shoulders-arms";
import { lowerCoreAndTraps } from "./exercises-lower-core";
import type { Exercise } from "./types";

export const exercises: Exercise[] = [
  ...chestAndBack,
  ...shouldersAndArms,
  ...lowerCoreAndTraps,
];

export const exerciseBySlug = new Map(exercises.map((e) => [e.slug, e]));
export const exerciseById = new Map(exercises.map((e) => [e.id, e]));
