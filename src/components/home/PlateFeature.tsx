"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { Plate3D } from "@/components/three/Plate3D";
import { exercises } from "@/data/exercises";
import { MUSCLE_CATEGORIES } from "@/data/types";
import { ArrowUpRight } from "@/components/ui/Icons";

export function PlateFeature() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden border-b border-line bg-[#0b0b0a]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] noise-line" aria-hidden="true" />
      <div className="container-frame relative py-16 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="mb-5 flex items-center gap-4">
              <span className="label text-red">05</span>
              <span className="h-px w-8 bg-line-strong" />
              <span className="eyebrow">{t("The movement library")}</span>
            </div>
            <h2 className="font-display text-[clamp(3rem,7vw,7rem)] leading-[0.84] text-bone">
              <span className="metal-text">48</span> {t("MOVEMENTS.")}
              <br />
              {t("NINE CATEGORIES.")}
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
{t("Every exercise in the archive is documented with a start position, execution, three common mistakes, variations, ¶»§q«^