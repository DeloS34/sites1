"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { BuilderProgram } from "@/lib/builder/types";
import { saveProgram } from "@/lib/builder/storage";
import { StoryCardButton } from "@/components/builder/StoryCard";
import { ShareActions } from "@/components/share/ShareActions";
import { ArrowUpRight, CheckIcon, PrintIcon } from "@/components/ui/Icons";

export function SharedProgramActions({ program, code }: { program: BuilderProgram; code: string }) {
  const [notice, setNotice] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const importProgram = () => {
    saveProgram(program);
    setSaved(true);
    setNotice("Saved to My programs in this browser.");
  };

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Link href={`/builder?share=${code}`} className="btn btn-primary">
          <span>Open in builder</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
        <button type="button" onClick={importProgram} className="btn btn-ghost" disabled={saved}>
          <CheckIcon className="h-3.5 w-3.5" />
          <span>{saved ? "Saved locally" : "Save to my programs"}</span>
        </button>
        <button type="button" onClick={() => window.print()} className="btn btn-ghost">
          <PrintIcon¶»§q«^