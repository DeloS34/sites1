"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { athletes } from "@/data/athletes";
import { useLanguage } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

const picks = ["arnold-schwarzenegger", "dorian-yates", "frank-zane", "chris-bumstead"]
  .map((id) => athletes.find((athlete) => athlete.id === id))
  .filter((athlete): athlete is (typeof athletes)[number] => Boolean(athlete));

const metrics = [
  { key: "volume", label: "Volume" },
  { key: "intensity", label: "Intensity" },
  { key: "frequency", label: "Frequency" },
  { key: "recovery", label: "Recovery emphasis" },
] as const;

export function TrainingDNA() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState(picks[0]?.id ?? "");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const active = picks.find((athlete) => athlete.id === activeId) ?? picks[0];

  if (!active) return null;

  return (
    <section className="section-space border-b border-line bg-coal" ref={ref}>
      <div className="container-frame">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="label text-red">03</span>
              <span className="h-px w-8 bg-line-strong" />
              <span className="eyebrow">{t("Train¶»§q«^