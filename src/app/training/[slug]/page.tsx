import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { programs, programBySlug } from "@/data/programs";
import { athleteById } from "@/data/athletes";
import { exerciseById } from "@/data/exercises";
import { EQUIPMENT_LABELS, SPLIT_LABELS } from "@/data/types";
import { AthleteArtwork } from "@/components/art/AthleteArtwork";
import { StatusBadge } from "@/components/ui/Badges";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { ShareActions } from "@/components/share/ShareActions";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { ArrowUpRight, ExternalIcon } from "@/components/ui/Icons";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const program = programBySlug.get(slug);
  if (!program) return { title: "Program not found" };
  const athlete = athleteById.get(program.athleteId);
  return {
    title: program.title,
    description: `${program.title} â€” ${athlete?.name ?? "an archive program"}. ${program.description}`,
    alternates: { canonical: `/training/${program.slug}` },
    openGraph: {
      title: `${program.title} â€” Iron Legends`,
      description: program.description,
      url: `/tr¶»§q«^