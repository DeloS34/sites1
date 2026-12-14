"use client";

import { create } from "zustand";
import { athleteById } from "@/data/athletes";
import { programById } from "@/data/programs";
import { exerciseById } from "@/data/exercises";

export type FavoriteKind = "athletes" | "programs" | "exercises";

type StoredFavorites = {
  athletes: string[];
  programs: string[];
  exercises: string[];
};

type FavoritesState = StoredFavorites & {
  hydrated: boolean;
  hydrate: () => void;
  toggle: (kind: FavoriteKind, id: string) => void;
  isFavorite: (kind: FavoriteKind, id: string) => boolean;
  clear: () => void;
  total: () => number;
};

const STORAGE_KEY = "iron-legends:favorites:v1";

const empty: StoredFavorites = { athletes: [], programs: [], exercises: [] };

function isValidList(value: unknown, validIds: Set<string>): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(
    new Set(value.filter((item): item is string => typeof item === "string" && validIds.has(item))),
  );
}

function safeParse(raw: string | null): StoredFavorites {
  if (!raw) return empty;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return empty;
    const record = parsed as Record<string, unknown>;
    return {
      athletes: isValidList(record.athletes, new Set(athleteById.keys())),
      programs: isValidList(record.programs, new Set(programById.keys())),
      exercises: isValidList(record.exercises, new Set(exerciseById.keys())),
    };
  } catch {
    return empty¶»§q«^