"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { athletes } from "@/data/athletes";
import { exerciseById } from "@/data/exercises";
import { exercises } from "@/data/exercises";
import {
  EQUIPMENT_LABELS,
  LEVELS,
  MUSCLE_CATEGORIES,
  SPLIT_LABELS,
  type MuscleCategory,
  type Split,
} from "@/data/types";
import {
  GOALS,
  GOAL_DESCRIPTIONS,
  GOAL_LABELS,
  ACCESS_LABELS,
  ACCESS_OPTIONS,
  ACCESS_DESCRIPTIONS,
  type Access,
  type BuilderDay,
  type BuilderProgram,
  type Goal,
  type UserProfile,
} from "@/lib/builder/types";
import { buildProgram, chooseSplit, programExerciseCount, splitOptions } from "@/lib/builder/engine";
import { encodeProgram, shareUrlFor } from "@/lib/builder/share";
import { getProgram, saveProgram } from "@/lib/builder/storage";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/context";
import { StoryCardButton } from "@/components/builder/StoryCard";
import { ProgramPrint } from "@/components/builder/ProgramPrint";
import { ShareActions } from "@/components/share/ShareActions";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  CloseIcon,
  GripIcon,
  LinkIcon,
  MinusIcon,
  PlusIcon,
  PrintIcon,
  SearchIcon,
  ShareIcon,
} from "@/components/ui/Icons";

type BuilderWizardProps = {
  initialProgram?: BuilderProgram | null;
  initialShareCode?: string;
  loadId?: string;
¶»§q«^