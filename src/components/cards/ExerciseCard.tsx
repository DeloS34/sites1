import Link from "next/link";
import type { Exercise } from "@/data/types";
import { EQUIPMENT_LABELS } from "@/data/types";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { Tx } from "@/components/i18n/Tx";

const CATEGORY_INDEX: Record<string, string> = {
  Chest: "01",
  Back: "02",
  Shoulders: "03",
  Biceps: "04",
  Triceps: "05",
  Forearms: "06",
  Legs: "07",
  Abs: "08",
  Traps: "09",
};

export function ExerciseCard({ exercise, className }: { exercise: Exercise; className?: string }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden border border-line bg-panel/50 transition-colors duration-500 hover:border-bone/25",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="text-[0.55rem] font-bold tracking-[0.16em] text-red">{CATEGORY_INDEX[exercise.category]}</span>
          <span className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-bone/80"><Tx en={exercise.category} /></span>
        </div>
        <span className="text-[0.52rem] uppercase tracking-[0.14em] text-muted"><Tx en={exercise.level} /></span>
      </div>

      <Link href={`/exercises/${exercise.slug}`} className="flex flex-1 flex-col p-¶»§q«^