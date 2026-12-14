"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { historyPeriods } from "@/data/history";
import { athleteById } from "@/data/athletes";
import { ArrowUpRight, ExternalIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export function HistoryTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start center", "end center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25, restDelta: 0.001 });
  const [active, setActive] = useState(historyPeriods[0]?.slug ?? "");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-era-section]"));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef}>
      <div className="sticky top-[72px] z-40 border-b border-line bg-ink/90 backdrop-blur-xl">
        <div classN¶»§q«^