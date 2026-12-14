"use client";

import { useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  variant?: "rise" | "fade" | "mask";
  style?: CSSProperties;
};

export function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  variant = "rise",
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });

  const base =
    variant === "mask"
      ? "clip-path: inset(0 0 100% 0); transition: clip-path 1.1s cubic-bezier(0.22,1,0.36,1)"
      : variant === "fade"
        ? "opacity: 0; transition: opacity 1s cubic-bezier(0.22,1,0.36,1)"
        : "opacity: 0; transform: translate3d(0, 28px, 0); transition: opacity 0.9s cubic-bezier(0.22,1,0.36,1), transform 0.9s cubic-bezier(0.22,1,0.36,1)";

  return (
    <Tag
      ref={ref}
      className={cn(variant === "mask" && "will-change-[clip-path]", className)}
      style={{
        ...(variant === "mask"
          ? { clipPath: inView ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)" }
          : { opacity: inView ? 1 : 0, transform: variant === "rise" && !inView ? "translate3d(0,28px,0)" : undefined }),
        transition: variant === "mask"
          ? "clip-path 1.1s cubic-bezier(0.22,1,0.36,1)"
          : variant === "fade"
            ?¶»§q«^