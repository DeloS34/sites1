"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import type { Athlete } from "@/data/types";

const metrics = [
  { key: "volume", label: "Volume" },
  { key: "intensity", label: "Intensity" },
  { key: "frequency", label: "Frequency" },
  { key: "recovery", label: "Recovery emphasis" },
] as const;

export function PhilosophyBars({ athlete }: { athlete: Athlete }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref} className="border border-line bg-ink/50 p-5 sm:p-7">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <span className="eyebrow">Training profile</span>
        <span className="text-[0.5rem] uppercase tracking-[0.16em] text-muted">0 â€” 100 Â· editorial</span>
      </div>
      <div className="mt-5 space-y-5">
        {metrics.map((metric, index) => {
          const value = athlete.philosophy.profile[metric.key];
          return (
            <div key={metric.key}>
              <div className="mb-2 flex items-baseline justify-between">
                <span className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-bone/75">{metric.label}</span>
                <span className="font-display text-xl leading-none text-bone">{value}</span>
              </div>
              <div className="h-[3px] w-full bg-line">
                <div
                  className="h-[3px] bg¶»§q«^