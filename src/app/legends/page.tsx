import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { AthleteCard } from "@/components/cards/AthleteCard";
import { athletes } from "@/data/athletes";
import { ERA_LABELS, ERA_IDS } from "@/data/types";
import { ArrowUpRight } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Legends",
  description:
    "Eleven bodybuilding legends profiled with sourced biographies, milestones, achievements, training philosophy, programs, and related exercises.",
  alternates: { canonical: "/legends" },
};

export default function LegendsPage() {
  const eraCount = new Set(athletes.map((athlete) => athlete.era)).size;

  return (
    <>
      <PageIntro
        index="01"
        eyebrow="The roster"
        title={"TWENTY-ONE\nLEGENDS."}
        description="Champions, outliers, and era-defining physiques. Each profile is built from public records, labelled by confidence, and connected to the programs and movements that shaped it."
        meta={[
          { label: "Profiles", value: String(athletes.length).padStart(2, "0") },
          { label: "Eras represented", value: String(eraCount).padStart(2, "0") },
          { label: "Documented", value: "Sourced" },
          { label: "Photography", value: "None" },
        ]}
        breadcrumb={[{ href: "/legends", label: "Legends" }]}
      >
        <div className="flex flex-wrap gap-2 border-t border-¶»§q«^