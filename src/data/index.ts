export * from "./types";
export { athletes, athleteBySlug, athleteById } from "./athletes";
export { programs, programBySlug, programById } from "./programs";
export { exercises, exerciseBySlug, exerciseById } from "./exercises";
export { historyPeriods, historyBySlug } from "./history";

import { athletes } from "./athletes";
import { programs } from "./programs";
import { exercises } from "./exercises";

export const stats = {
  athletes: athletes.length,
  programs: programs.length,
  exercises: exercises.length,
  eras: 6,
  categories: 9,
};

export const siteMeta = {
  name: "IRON LEGENDS",
  tagline: "BUILT BY DISCIPLINE. REMEMBERED FOREVER.",
  description:
    "An editorial archive of bodybuilding's defining physiques, training methods, and eras. Biographies, programs, and a movement encyclopedia built for study.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://iron-legends.vercel.app",
  locale: "en_US",
  author: "Iron Legends Archive",
};
