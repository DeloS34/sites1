import type { Exercise } from "./types";

export const shouldersAndArms: Exercise[] = [
  {
    id: "barbell-overhead-press",
    slug: "barbell-overhead-press",
    name: "Barbell Overhead Press",
    category: "Shoulders",
    equipment: "barbell",
    level: "Intermediate",
    primaryMuscles: ["Anterior deltoid", "Lateral deltoid"],
    secondaryMuscles: ["Triceps brachii", "Upper chest", "Core"],
    summary:
      "A standing vertical press that builds shoulder strength and total-body bracing.",
    startPosition:
      "Stand with the feet hip-width apart, bar on the front delts, hands just outside the shoulders, ribs stacked over the pelvis.",
    execution: [
      "Brace the abs and squeeze the glutes.",
      "Press the bar up, moving the head slightly back so the bar clears the chin.",
      "Push the head forward once the bar passes the forehead.",
      "Finish with the bar over the mid-foot and the arms extended.",
      "Lower along the same path to the collarbone.",
    ],
    mistakes: [
      "Leaning back and pressing from the lumbar spine.",
      "Pressing around the head instead of moving the head back.",
      "Losing the brace and letting the ribs flare.",
    ],
    variations: [
      { name: "Seated Dumbbell Press", description: "A supported vertical press with independent arms." },
      { name: "Push Press", description: "A leg drive assists the press, allowing heavier loads and a more athletic rhythm." },
    ],
    safety: [
      "Keep the bar¶»§q«^