import { ImageResponse } from "next/og";
import { programBySlug } from "@/data/programs";
import { athleteById } from "@/data/athletes";
import { SPLIT_LABELS } from "@/data/types";
import { ArchiveOg } from "@/components/seo/ArchiveOg";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Iron Legends training program";

export default async function ProgramOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = programBySlug.get(slug);
  if (!program) {
    return new ImageResponse(
      <ArchiveOg eyebrow="Program not found" title="IRON LEGENDS" description="The requested program is not in the archive." footer="ARCHIVE OF STRENGTH" />,
      size,
    );
  }
  const athlete = athleteById.get(program.athleteId);
  return new ImageResponse(
    <ArchiveOg
      eyebrow={athlete ? `A program study · ${athlete.name}` : "A program study"}
      title={program.title}
      description={program.description}
      footer={`${SPLIT_LABELS[program.split].toUpperCase()} · ${program.level.toUpperCase()} · ${program.exercises.length} MOVEMENTS`}
    />,
    size,
  );
}
