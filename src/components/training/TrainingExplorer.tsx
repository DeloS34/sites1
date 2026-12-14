"use client";

import { useMemo, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { programs } from "@/data/programs";
import { athletes } from "@/data/athletes";
import {
  EQUIPMENT,
  EQUIPMENT_LABELS,
  LEVELS,
  MUSCLE_CATEGORIES,
  PROGRAM_STATUSES,
  SPLITS,
  SPLIT_LABELS,
  type ProgramStatus,
} from "@/data/types";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { FilterIcon, CloseIcon, ArrowRight } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/context";

const STATUS_LABELS: Record<ProgramStatus, string> = {
  verified: "Verified",
  reconstructed: "Reconstructed",
  "commonly-attributed": "Commonly attributed",
};

type FilterKey = "athlete" | "muscle" | "split" | "level" | "equipment" | "status";

const FILTER_KEYS: FilterKey[] = ["athlete", "muscle", "split", "level", "equipment", "status"];

export function TrainingExplorer() {
  const { t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const filters = useMemo(() => {
    const result: Record<FilterKey, string> = {
      athlete: "",
      muscle: "",
      split: "",
      level: "",
      equipment: "",
      status: "",
    };
    for (const key of FILTER_KEYS)¶»§q«^