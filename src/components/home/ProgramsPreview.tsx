"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { programs } from "@/data/programs";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight } from "@/components/ui/Icons";

export function ProgramsPreview() {
  const { t } = useLanguage();
  const picks = programs.filter((program) => program.featured).slice(0, 6);

  return (
    <section className="section-space border-b border-line bg-coal">
      <div className="container-frame">
        <SectionHeading
          index="04"
          eyebrow="Training programs"
          title={"METHODS,\nNOT MYTHS."}
          description="Programs reconstructed from public training records â€” each one labelled by how well it is documented. Where sets and reps are not supported by a source, the archive says so."
          action={{ href: "/training", label: "All 31 programs" }}
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {picks.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="max-w-xl text-xs leading-relaxed text-muted">
            <span className="text-bone">{t("Read the label:")}</span>{" "}¶»§q«^