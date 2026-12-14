import type { Program } from "./types";
import { extraPrograms } from "./programs-extended";

const wiki = (title: string) => ({
  label: `Wikipedia â€” ${title}`,
  url: `https://en.wikipedia.org/wiki/${title.replace(/ /g, "_")}`,
});

export const programs: Program[] = [
  {
    id: "golden-era-six-day",
    slug: "golden-era-six-day-split",
    title: "Golden Era Six-Day Split",
    athleteId: "arnold-schwarzenegger",
    split: "arnold-split",
    level: "Advanced",
    equipment: ["barbell", "dumbbell", "cable", "machine"],
    targetMuscles: ["Chest", "Back", "Shoulders", "Biceps", "Triceps", "Legs"],
    status: "reconstructed",
    statusNote:
      "Reconstructed from Arnold's published training descriptions and Golden Era interviews. The structure is widely reported; exact weekly sets varied by preparation phase.",
    philosophy:
      "Two sessions a day, six days a week, with the body split across opposing muscle groups. Volume is high, but each pairing is chosen so one session supports the next rather than repeating the same fatigue.",
    description:
      "The classic Arnold split pairs chest with back, shoulders with arms, and legs with a second smaller session. It built the shape and work capacity that defined the 1970s, and it remains a template for lifters who can recover from frequent high-volume training.",
    frequency: "6 days per week, often twice daily",
    duration: "8â€“12 weeks",
    exercises: [
      { exerciseId: "barbell-bench-press", sets:¶»§q«^