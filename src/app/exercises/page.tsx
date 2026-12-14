import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/layout/PageIntro";
import { ExerciseExplorer } from "@/components/exercises/ExerciseExplorer";
import { exercises } from "@/data/exercises";
import { MUSCLE_CATEGORIES } from "@/data/types";

export const metadata: Metadata = {
  title: "Exercise Library",
  description:
    "Forty-eight bodybuilding exercises across nine muscle categories, each with start position, execution, mistakes, variations, safety notes, and a start-and-end diagram.",
  alternates: { canonical: "/exercises" },
};

export default function ExercisesPage() {
  return (
    <>
      <PageIntro
        index="03"
        eyebrow="Movement library"
        title={"FORTY-EIGHT\nMOVEMENTS."}
        description="A technical encyclopedia of the lifts that built the sport. Search, filter, and study the start position, the execution, the mistakes, and the safer alternatives."
        meta={[
          { label: "Exercises", value: String(exercises.length).padStart(2, "0") },
          { label: "Categories", value: String(MUSCLE_CATEGORIES.length).padStart(2, "0") },
          { label: "Diagrams", value: "All" },
          { label: "Photography", value: "None" },
        ]}
        breadcrumb={[{ href: "/exercises", label: "Exercises" }]}
      >
        <div className="flex flex-wrap gap-2 border-t border-line pt-5">
          {MUSCLE_CATEGORIES.map((category) => {
            const count = exercises.fi¶»§q«^