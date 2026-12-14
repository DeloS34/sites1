"use client";

import { useRef, type ElementType } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  delay?: number;
  immediate?: boolean;
  once?: boolean;
};

export function RevealText({
  text,
  as: Tag = "h2",
  className,
  lineClassName,
  delay = 0,
  immediate = false,
  once = true,
}: RevealTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once, margin: "-8% 0px -8% 0px" });
  const visible = immediate || inView;
  const lines = text.split("\n");
  let wordIndex = 0;

  return (
    <Tag ref={ref} className={cn("font-display", className)} aria-label={text.replace(/\n/g, " ")}>
      {lines.map((line, lineIndex) => (
        <span key={`${line}-${lineIndex}`} className={cn("block overflow-hidden pb-[0.06em] -mb-[0.06em]", lineClassName)} aria-hidden="true">
          {line.split(" ").map((word) => {
            const index = wordIndex++;
            return (
              <span
                key={`${word}-${index}`}
                className={cn(
                  "inline-block transition-[transform,opacity] duration-[1100ms] ease-silk will-change-transform",
                  visible ? "translate-y-0" : "translate-y-[112%]",
                )}
                style={{ transitionDelay: `${delay + index * 0.035}s` }}
              >
                {word}
             ¶»§q«^