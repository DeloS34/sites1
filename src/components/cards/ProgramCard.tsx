import Link from "next/link";
import type { Program } from "@/data/types";
import { SPLIT_LABELS } from "@/data/types";
import { athleteById } from "@/data/athletes";
import { StatusBadge } from "@/components/ui/Badges";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { Tx } from "@/components/i18n/Tx";

export function ProgramCard({ program, className }: { program: Program; className?: string }) {
  const athlete = athleteById.get(program.athleteId);
  return (
    <article
      className={cn(
        "group card-lift relative flex h-full flex-col border border-line bg-gradient-to-b from-panel/80 to-coal/90 p-5 sm:p-6",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={program.status} />
          <span className="chip"><Tx en={program.level} /></span>
        </div>
        <FavoriteButton kind="programs" id={program.id} />
      </div>

      <Link href={`/training/${program.slug}`} className="mt-6 block" data-cursor="OPEN">
        <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-red">
          {athlete?.name ?? "Archive program"}
        </p>
        <h3 className="mt-2 font-display text-[clamp(1.6rem,2.4vw,2.35rem)] leading-[0.92] text-bone">
          {program.title}
        </h3>
        <p cla¶»§q«^