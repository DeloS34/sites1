"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { exercises } from "@/data/exercises";
import {
  EQUIPMENT,
  EQUIPMENT_LABELS,
  LEVELS,
  MUSCLE_CATEGORIES,
} from "@/data/types";
import { ExerciseCard } from "@/components/cards/ExerciseCard";
import { ArrowRight, CloseIcon, FilterIcon, SearchIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/context";
import { RU } from "@/lib/i18n/translations";

type Filters = {
  category: string;
  equipment: string;
  level: string;
  q: string;
  sort: string;
};

const SORTS = [
  { value: "editorial", label: "Editorial order" },
  { value: "name-asc", label: "Name Aâ€“Z" },
  { value: "name-desc", label: "Name Zâ€“A" },
  { value: "category", label: "Category" },
  { value: "level", label: "Level" },
];

export function ExerciseExplorer() {
  const { t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const filters: Filters = useMemo(
    () => ({
      category: searchParams.get("category") ?? "",
      equipment: searchParams.get("equipment") ?? "",
      level: searchParams.get("level") ?? "",
      q: searchParams.get("q") ?? "",
      sort: searc¶»§q«^