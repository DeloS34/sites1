"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { Hero3D } from "@/components/three/Hero3D";
import { Magnetic } from "@/components/ui/Magnetic";
import { ArrowDown, ArrowUpRight } from "@/components/ui/Icons";
import { stats } from "@/data";

export function HeroSection() {
  const { t } = useLanguage();
  return (
    <section className="relative min-h-[100svh] overflow-hidden border-b border-line">
      <div className="absolute inset-0 vignette" aria-hidden="true" />
      <div className="absolute inset-0 z-0 opacity-90">
        <Hero3D />
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(8,8,8,0.86)_0%,rgba(8,8,8,0.1)_32%,rgba(8,8,8,0.15)_58%,#080808_100%)]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-y-0 left-[8%] z-[1] hidden w-px bg-gradient-to-b from-transparent via-bone/10 to-transparent lg:block" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-[8%] z-[1] hidden w-px bg-gradient-to-b from-transparent via-bone/10 to-transparent lg:block" aria-hidden="true" />

      <div className="container-frame relative z-10 flex min-h-[100svh] flex-col pb-6 pt-28 sm:pt-32">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
  ¶»§q«^