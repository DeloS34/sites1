"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/Icons";
import { historyPeriods } from "@/data/history";
import { stats } from "@/data";

export function Manifesto() {
  const { t } = useLanguage();
  return (
    <section className="section-space border-b border-line">
      <div className="container-frame">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="label text-red">00</span>
              <span className="h-px w-8 bg-line-strong" />
              <span className="eyebrow">{t("The premise")}</span>
            </div>
            <h2 className="font-display text-[clamp(2.9rem,6.4vw,6.6rem)] leading-[0.87] text-bone">
              {t("THE BODY IS A")}<br />
              <span className="metal-text">{t("RECORD OF EVERY")}</span>
              <br />
              {t("DECISION")}<span className="text-red">.</span>
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="text-base leading-relaxed text-[#b7b3a9]">
              {t("Before the supplements, the sponsorships, and the highlight reels, there was a person under a bar making a choice about h¶»§q«^