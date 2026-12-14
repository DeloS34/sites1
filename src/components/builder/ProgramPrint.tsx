import { athleteById } from "@/data/athletes";
import { exerciseById } from "@/data/exercises";
import { SPLIT_LABELS } from "@/data/types";
import { GOAL_LABELS, type BuilderProgram } from "@/lib/builder/types";
import { programExerciseCount } from "@/lib/builder/engine";

export function ProgramPrint({ program }: { program: BuilderProgram }) {
  const athlete = program.inspiredBy ? athleteById.get(program.inspiredBy) : undefined;
  return (
    <div className="program-print">
      <header style={{ borderBottom: "2px solid #111", paddingBottom: 16, marginBottom: 24 }}>
        <p style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase" }}>Iron Legends â€” Archive of Strength</p>
        <h1 style={{ fontFamily: "Anton, Impact, sans-serif", fontSize: 44, lineHeight: 0.92, margin: "12px 0 8px" }}>
          {program.name}
        </h1>
        <p style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase" }}>
          {program.daysPerWeek} days Â· {GOAL_LABELS[program.goal]} Â· {program.level} Â· {SPLIT_LABELS[program.split]} Â·{" "}
          {programExerciseCount(program)} movements
        </p>
        {athlete ? (
          <p style={{ fontSize: 11, marginTop: 6 }}>
            Inspired by {athlete.name}. This is an adaptation, not an athlete-authored program.
          </p>
        ) : null}
      </header>

      {program.days.map((day, dayIndex) => (
        <section key={day.id} style={{ breakInside: "avoid", marginBottom: 22 }}>
          <h2 st¶»§q«^