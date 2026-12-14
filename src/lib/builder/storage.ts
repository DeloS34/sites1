import { athleteById } from "@/data/athletes";
import { exerciseById } from "@/data/exercises";
import { LEVELS, SPLITS, type Level, type Split } from "@/data/types";
import {
  ACCESS_OPTIONS,
  GOALS,
  MAX_DAYS,
  MIN_DAYS,
  type Access,
  type BuilderDay,
  type BuilderProgram,
  type Goal,
  type SavedProgram,
} from "./types";

export const BUILDER_STORAGE_KEY = "iron-legends:builder:v1";
const MAX_SAVED = 30;

function validGoal(value: unknown): value is Goal {
  return typeof value === "string" && (GOALS as readonly string[]).includes(value);
}

function validAccess(value: unknown): value is Access {
  return typeof value === "string" && (ACCESS_OPTIONS as readonly string[]).includes(value);
}

function validLevel(value: unknown): value is Level {
  return typeof value === "string" && (LEVELS as readonly string[]).includes(value);
}

function validSplit(value: unknown): value is Split {
  return typeof value === "string" && (SPLITS as readonly string[]).includes(value);
}

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function newId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function sanitizeDay(value: unknown, index: number): BuilderDay | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (!Ar¶»§q«^