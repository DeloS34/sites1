import { athletes } from "@/data/athletes";
import { programs } from "@/data/programs";
import { exercises } from "@/data/exercises";
import { historyPeriods } from "@/data/history";
import { ERA_LABELS } from "@/data/types";

export type SearchGroup = "Athletes" | "Programs" | "Exercises" | "Eras";

export type SearchEntry = {
  id: string;
  group: SearchGroup;
  title: string;
  subtitle: string;
  href: string;
  haystack: string;
  meta?: string;
};

export const searchEntries: SearchEntry[] = [
  ...athletes.map((athlete) => ({
    id: athlete.id,
    group: "Athletes" as const,
    title: athlete.name,
    subtitle: [athlete.nickname, ERA_LABELS[athlete.era], athlete.country].filter(Boolean).join(" Â· "),
    href: `/legends/${athlete.slug}`,
    haystack: [
      athlete.name,
      athlete.nickname ?? "",
      athlete.country,
      ERA_LABELS[athlete.era],
      athlete.shortBio,
      ...athlete.titles,
      ...athlete.milestones.map((m) => m.title),
    ]
      .join(" ")
      .toLowerCase(),
    meta: athlete.titles[0],
  })),
  ...programs.map((program) => {
    const athlete = athletes.find((a) => a.id === program.athleteId);
    return {
      id: program.id,
      group: "Programs" as const,
      title: program.title,
      subtitle: `${athlete?.name ?? "Unknown"} Â· ${program.level} Â· ${program.frequency}`,
      href: `/training/${program.slug}`,
      haystack: [
        program.title,
        program.description,
        program.philosophy,
        a¶»§q«^