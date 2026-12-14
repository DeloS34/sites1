import { exerciseById } from "@/data/exercises";
import type { MuscleCategory } from "@/data/types";

export const SESSIONS_STORAGE_KEY = "iron-legends:sessions:v1";
const MAX_SESSIONS = 200;

export type SessionEntry = {
  exerciseId: string;
  done: boolean;
  weightKg?: number;
  reps?: number;
};

export type WorkoutSession = {
  id: string;
  dateISO: string;
  programId?: string;
  programName: string;
  dayTitle: string;
  durationMin: number;
  entries: SessionEntry[];
};

function newId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function num(value: unknown, min: number, max: number) {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return undefined;
  return Math.min(max, Math.max(min, n));
}

function sanitizeEntry(value: unknown): SessionEntry | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (typeof record.exerciseId !== "string" || !exerciseById.has(record.exerciseId)) return null;
  return {
    exerciseId: record.exerciseId,
    done: record.done === true,
    weightKg: num(record.weightKg, 0, 1000),
    reps: num(record.reps, 0, 10000),
  };
}

export function sanitizeSession(value: unknown): WorkoutSession | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, un¶»§q«^