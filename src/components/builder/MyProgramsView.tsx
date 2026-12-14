"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SPLIT_LABELS } from "@/data/types";
import { GOAL_LABELS, type SavedProgram } from "@/lib/builder/types";
import { programExerciseCount } from "@/lib/builder/engine";
import { encodeProgram, shareUrlFor } from "@/lib/builder/share";
import { deleteProgram, duplicateProgram, loadPrograms } from "@/lib/builder/storage";
import { ArrowUpRight, CloseIcon, LinkIcon, PlusIcon } from "@/components/ui/Icons";

export function MyProgramsView() {
  const [programs, setPrograms] = useState<SavedProgram[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setPrograms(loadPrograms());
    setHydrated(true);
    const sync = () => setPrograms(loadPrograms());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const share = async (program: SavedProgram) => {
    const code = encodeProgram(program);
    const url = shareUrlFor(code, window.location.origin);
    try {
      await navigator.clipboard.writeText(url);
      setNotice(`Share link copied for ${program.name}.`);
    } catch {
      setNotice("Copy failed. Open the share page and copy the address.");
    }
  };

  const remov¶»§q«^