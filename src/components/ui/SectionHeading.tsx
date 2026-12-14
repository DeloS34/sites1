"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { RevealText } from "@/components/ui/RevealText";
import { ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
  className?: string;
  titleClassName?: string;
  align?: "left" | "between";
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
  titleClassName,
  align = "between",
}: SectionHeadingProps) {
  const { t } = useLanguage();
  return (
    <div className={cn("relative", className)}>
      <div className="mb-6 flex items-center gap-4">
        {index ? <span className="label text-red">{index}</span> : null}
        <span className="h-px w-8 bg-line-strong" />
        <span className="eyebrow">{t(eyebrow)}</span>
      </div>

      <div
        className={cn(
          "grid gap-8 border-t border-line pt-7",
          align === "between" ? "md:grid-cols-[1fr_auto]" : "",
        )}
      >
        <div>
          <RevealText
            as="h2"
            text={t(title)}
            className={cn("text-[clamp(2.6rem,6.2vw,6.2rem)] leading-[0.88]", titleClassName)}
          />
          {description ? (
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
              {t(description)}
           ¶»§q«^