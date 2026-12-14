"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { RevealText } from "@/components/ui/RevealText";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { useLanguage } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

type PageIntroProps = {
  eyebrow: string;
  index?: string;
  title: string;
  description: string;
  meta?: { label: string; value: string }[];
  breadcrumb?: { href: string; label: string }[];
  children?: ReactNode;
  className?: string;
};

export function PageIntro({
  eyebrow,
  index,
  title,
  description,
  meta,
  breadcrumb,
  children,
  className,
}: PageIntroProps) {
  const { t } = useLanguage();
  return (
    <section className={cn("relative overflow-hidden border-b border-line pb-12 pt-32 sm:pb-16 sm:pt-40", className)}>
      {breadcrumb ? <BreadcrumbJsonLd items={breadcrumb} /> : null}
      <div className="pointer-events-none absolute inset-0 vignette" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bone/20 to-transparent"
        aria-hidden="true"
      />
      <div className="container-frame relative">
        <nav aria-label={t("Breadcrumb")} className="mb-10 flex flex-wrap items-center gap-2 text-[0.52rem] font-semibold uppercase tracking-[0.18em] text-muted">
          <Link href="/" className="hover:text-bone">{t("Home")}</Link>
          <span className="text-bon¶»§q«^