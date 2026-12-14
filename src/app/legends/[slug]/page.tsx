import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { athletes, athleteBySlug } from "@/data/athletes";
import { programById } from "@/data/programs";
import { exerciseById } from "@/data/exercises";
import { historyPeriods } from "@/data/history";
import { ERA_LABELS } from "@/data/types";
import { AthleteArtwork } from "@/components/art/AthleteArtwork";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { PhilosophyBars } from "@/components/athlete/PhilosophyBars";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { ExerciseCard } from "@/components/cards/ExerciseCard";
import { Chip } from "@/components/ui/Badges";
import { Reveal } from "@/components/ui/Reveal";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { ShareActions } from "@/components/share/ShareActions";
import { ArrowUpRight, CheckIcon, ExternalIcon } from "@/components/ui/Icons";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return athletes.map((athlete) => ({ slug: athlete.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const athlete = athleteBySlug.get(slug);
  if (!athlete) return { title: "Legend not found" };
  return {
    title: athlete.name,
    description: athlete.shortBio,
    alternates: { canonical: `/¶»§q«^