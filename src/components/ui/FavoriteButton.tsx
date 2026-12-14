"use client";

import { HeartIcon } from "@/components/ui/Icons";
import { useFavoritesStore, type FavoriteKind } from "@/lib/favorites";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  kind,
  id,
  withLabel = false,
  className,
}: {
  kind: FavoriteKind;
  id: string;
  withLabel?: boolean;
  className?: string;
}) {
  const hydrated = useFavoritesStore((state) => state.hydrated);
  const list = useFavoritesStore((state) => state[kind]);
  const toggle = useFavoritesStore((state) => state.toggle);
  const active = hydrated && list.includes(id);

  return (
    <button
      type="button"
      className={cn(
        "group inline-flex items-center justify-center gap-2 border text-[0.6rem] font-bold uppercase tracking-[0.14em] transition-colors duration-300",
        withLabel ? "h-11 px-4" : "h-10 w-10",
        active
          ? "border-red/60 bg-red/10 text-bone"
          : "border-line bg-ink/55 text-muted hover:border-bone/40 hover:text-bone",
        "backdrop-blur-md",
        className,
      )}
      aria-pressed={active}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      data-cursor={active ? "SAVED" : "SAVE"}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(kind, id);
      }}
    >
      <HeartIcon filled={active} className={cn("h-4 w-4", active && "text-red")} />
      {withLabel ? <span>{active ? "Saved" : "Save"}</span> : <span className="sr-only">{¶»§q«^