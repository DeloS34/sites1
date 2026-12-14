import Link from "next/link";
import type { Athlete } from "@/data/types";
import { ERA_LABELS } from "@/data/types";
import { AthleteArtwork } from "@/components/art/AthleteArtwork";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { Tx } from "@/components/i18n/Tx";

export function AthleteCard({ athlete, index, className }: { athlete: Athlete; index: number; className?: string }) {
  return (
    <article className={cn("group relative", className)}>
      <Link href={`/legends/${athlete.slug}`} className="block" data-cursor="READ">
        <div className="relative aspect-[4/5] overflow-hidden border border-line bg-coal">
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-silk group-hover:scale-[1.035]">
            <AthleteArtwork athlete={athlete} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-80" />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
            <span className="chip border-bone/20 bg-ink/50 text-bone/80 backdrop-blur-sm">
              <Tx en={ERA_LABELS[athlete.era]} />
            </span>
            <FavoriteButton kind="athletes" id={athlete.id} />
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <div className="flex items-en¶»§q«^