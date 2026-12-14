import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { athleteById } from "@/data/athletes";
import { SPLIT_LABELS } from "@/data/types";
import { GOAL_LABELS } from "@/lib/builder/types";
import { decodeProgram } from "@/lib/builder/share";
import { programExerciseCount } from "@/lib/builder/engine";
import { ProgramDocument } from "@/components/builder/ProgramDocument";
import { ProgramPrint } from "@/components/builder/ProgramPrint";
import { SharedProgramActions } from "@/components/builder/SharedProgramActions";
import { ArrowUpRight } from "@/components/ui/Icons";

type Params = { params: Promise<{ code: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { code } = await params;
  const program = decodeProgram(code);
  if (!program) {
    return {
      title: "Program not found",
      robots: { index: false, follow: false },
    };
  }
  const athlete = program.inspiredBy ? athleteById.get(program.inspiredBy) : undefined;
  const description = `${program.daysPerWeek}-day ${GOAL_LABELS[program.goal].toLowerCase()} program Â· ${program.level} Â· ${SPLIT_LABELS[program.split]} Â· ${programExerciseCount(program)} movements.${athlete ? ` Inspired by ${athlete.name}.` : ""} Built in the Iron Legends program builder.`;
  const image = `/share/${code}/opengraph-image`;
  return {
    title: `${program.name} â€” Shared Program`,
    description,
    alternates: ¶»§q«^