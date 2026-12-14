"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { athletes } from "@/data/athletes";
import { ERA_LABELS } from "@/data/types";
import { AthleteArtwork } from "@/components/art/AthleteArtwork";
import { useLanguage } from "@/lib/i18n/context";
import { ArrowUpRight } from "@/components/ui/Icons";
import { FavoriteButton } from "@/components/ui/FavoriteButton";

const featured = athletes.filter((athlete) => athlete.featured);

export function FeaturedLegends() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!section || !track || !progress) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
      const tween = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance() + window.innerHeight * 0.4}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRe¶»§q«^