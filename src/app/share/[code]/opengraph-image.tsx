import { ImageResponse } from "next/og";
import { athleteById } from "@/data/athletes";
import { SPLIT_LABELS } from "@/data/types";
import { GOAL_LABELS } from "@/lib/builder/types";
import { decodeProgram } from "@/lib/builder/share";
import { programExerciseCount } from "@/lib/builder/engine";
import { ArchiveOg } from "@/components/seo/ArchiveOg";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Iron Legends shared training program";

export default async function SharedProgramOpenGraphImage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const program = decodeProgram(code);
  if (!program) {
    return new ImageResponse(
      <ArchiveOg eyebrow="Shared program" title="PROGRAM NOT FOUND" description="This encoded program could not be reconstructed." footer="ARCHIVE OF STRENGTH" />,
      size,
    );
  }
  const athlete = program.inspiredBy ? athleteById.get(program.inspiredBy) : undefined;
  return new ImageResponse(
    <ArchiveOg
      eyebrow={athlete ? `Inspired by ${athlete.name}` : "Shared from the program builder"}
      title={program.name}
      description={`${program.daysPerWeek}-day ${GOAL_LABELS[program.goal].toLowerCase()} template · ${program.level} · ${programExerciseCount(program)} movements.`}
      footer={`${SPLIT_LABELS[program.split].toUpperCase()} · EDITABLE URL · LOCAL-FIRST`}
    />,
    size,
  );
}
