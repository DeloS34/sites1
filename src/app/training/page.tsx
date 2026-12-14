import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/layout/PageIntro";
import { TrainingExplorer } from "@/components/training/TrainingExplorer";
import { programs } from "@/data/programs";

export const metadata: Metadata = {
  title: "Training Programs",
  description:
    "Twenty-one bodybuilding training programs from Arnold to Sulek, with documented status, split, level, equipment, muscles, and linked exercises.",
  alternates: { canonical: "/training" },
};

export default function TrainingPage() {
  const reconstructed = programs.filter((program) => program.status === "reconstructed").length;
  const attributed = programs.filter((program) => program.status === "commonly-attributed").length;

  return (
    <>
      <PageIntro
        index="02"
        eyebrow="Training archive"
        title={"METHODS,\nNOT MYTHS."}
        description="Programs are historical documents, not influencer promises. Every entry is labelled verified, reconstructed, or commonly attributed, and sets and reps are only shown where the record supports them."
        meta={[
          { label: "Programs", value: String(programs.length).padStart(2, "0") },
          { label: "Reconstructed", value: String(reconstructed).padStart(2, "0") },
          { label: "Attributed", value: String(attributed).padStart(2, "0") },
          { label: "Warning", value: "Read first" },
        ]}
        breadcrumb={[{ href: "/training", label: "Training¶»§q«^