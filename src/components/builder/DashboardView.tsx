"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { exerciseById } from "@/data/exercises";
import { SPLIT_LABELS } from "@/data/types";
import type { SavedProgram } from "@/lib/builder/types";
import { loadPrograms } from "@/lib/builder/storage";
import {
  addSession,
  completedCount,
  deleteSession,
  loadSessions,
  muscleFrequency,
  personalRecords,
  sessionsSince,
  type WorkoutSession,
} from "@/lib/builder/sessions";
import { RestTimer } from "@/components/builder/RestTimer";
import { ArrowUpRight, CheckIcon, CloseIcon } from "@/components/ui/Icons";
import { useLanguage } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

type DraftEntry = { done: boolean; weight: string; reps: string };

function todayDayIndex(program: SavedProgram) {
  const weekday = (new Date().getDay() + 6) % 7; // Monday = 0
  return weekday % program.days.length;
}

function fmtElapsed(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function DashboardView() {
  const { t } = useLanguage();
  const [programs, setPrograms] = useState<SavedProgram[]>([]);
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [programId, setProgramId] = useState("");
  const [dayIndex, setDayIndex] = useState<numb¶»§q«^