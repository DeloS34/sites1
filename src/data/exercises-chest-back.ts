import type { Exercise } from "./types";

export const chestAndBack: Exercise[] = [
  {
    id: "barbell-bench-press",
    slug: "barbell-bench-press",
    name: "Barbell Bench Press",
    category: "Chest",
    equipment: "barbell",
    level: "Intermediate",
    primaryMuscles: ["Pectoralis major", "Pectoralis minor"],
    secondaryMuscles: ["Anterior deltoid", "Triceps brachii"],
    summary:
      "The benchmark horizontal press. It builds pressing strength and chest mass through a full range with both feet planted.",
    startPosition:
      "Lie on a flat bench with eyes under the bar. Grip slightly wider than shoulder width, squeeze the shoulder blades down and back, plant the feet, and unrack with straight wrists.",
    execution: [
      "Lower the bar under control toward the lower chest, keeping the elbows slightly tucked.",
      "Touch the chest without bouncing and keep the shoulder blades retracted.",
      "Press the bar up and slightly back toward the rack position.",
      "Drive through the floor with the legs while keeping the hips on the bench.",
      "Finish with the elbows extended and the bar over the shoulders, then reset.",
    ],
    mistakes: [
      "Flaring the elbows to ninety degrees, which shifts stress to the shoulders.",
      "Bouncing the bar off the chest instead of controlling the touch.",
      "Lifting the hips to shortcut the press.",
    ],
    variations: [
      { name: "Paused Bench Press", description: "Pause for one second on t¶»§q«^