import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { exercises, exerciseBySlug, exerciseById } from "@/data/exercises";
import { programs } from "@/data/programs";
import { EQUIPMENT_LABELS } from "@/data/types";
import { ExerciseDiagram } from "@/components/art/ExerciseDiagram";
import { ExerciseCard } from "@/components/cards/ExerciseCard";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { Chip } from "@/components/ui/Badges";
import { ArrowUpRight, CheckIcon, ExternalIcon } from "@/components/ui/Icons";
import { Exercise3D } from "@/components/three/Exercise3D";
import { Tx } from "@/components/i18n/Tx";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return exercises.map((exercise) => ({ slug: exercise.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const exercise = exerciseBySlug.get(slug);
  if (!exercise) return { title: "Exercise not found" };
  return {
    title: exercise.name,
    description: `${exercise.summary} ${exercise.category} Â· ${EQUIPMENT_LABELS[exercise.equipment]} Â· ${exercise.level}.`,
    alternates: { canonical: `/exercises/${exercise.slug}` },
    openGraph: {
      title: `${exercise.name} â€” Iron Legends`,
      description: exercise.summary,
      url: `/exercises/${exercise.slug}`,
      type: "article",
    },
  };
}

expor¶»§q«^