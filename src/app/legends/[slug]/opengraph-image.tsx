import { ImageResponse } from "next/og";
import { athleteBySlug } from "@/data/athletes";
import { ERA_LABELS } from "@/data/types";
import { ArchiveOg } from "@/components/seo/ArchiveOg";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Iron Legends athlete profile";

export default async function AthleteOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const athlete = athleteBySlug.get(slug);
  if (!athlete) {
    return new ImageResponse(
      <ArchiveOg eyebrow="Legend not found" title="IRON LEGENDS" description="The requested profile is not in the archive." footer="ARCHIVE OF STRENGTH" />,
      size,
    );
  }
  return new ImageResponse(
    <ArchiveOg
      eyebrow={ERA_LABELS[athlete.era]}
      title={athlete.name}
      description={athlete.shortBio}
      footer={`${athlete.country.toUpperCase()} · ${athlete.activeYears}`}
    />,
    size,
  );
}
