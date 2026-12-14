import type { Program } from "./types";

/**
 * Programs for the extended roster. Statuses are conservative: where no
 * verbatim primary-source plan is confirmed, the program is labelled
 * reconstructed (editorial synthesis) or commonly attributed.
 */
export const extraPrograms: Program[] = [
  {
    id: "columbu-power-physique",
    slug: "franco-columbu-power-physique",
    title: "Power & Physique",
    athleteId: "franco-columbu",
    split: "powerbuilding",
    level: "Advanced",
    equipment: ["barbell", "dumbbell", "plate"],
    targetMuscles: ["Legs", "Back", "Chest", "Traps"],
    status: "reconstructed",
    statusNote:
      "Editorial reconstruction from Columbu's documented powerlifting base and Golden Era bodybuilding practice. No verbatim fixed plan is published; loads and pairings here are synthesis.",
    philosophy:
      "Heavy compounds first, then physique work. Columbu's career argues that a powerlifting base — squat, deadlift, press — builds the density a smaller frame needs.",
    description:
      "A powerbuilding week in Columbu's spirit: two heavy compound days built around squat and deadlift progressions, followed by upper-body hypertrophy work.",
    frequency: "4 days / week",
    duration: "8 weeks",
    exercises: [
      { exerciseId: "barbell-back-squat", sets: "5", reps: "5", rest: "180 sec" },
      { exerciseId: "barbell-deadlift", sets: "4", reps: "3–5", rest: "180 sec" },
      { exerciseId: "barbell-row", sets: "4", reps: "6ⶻ�q�^