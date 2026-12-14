"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative flex min-h-[88svh] items-center overflow-hidden pb-20 pt-32">
      <div className="pointer-events-none absolute inset-0 vignette" aria-hidden="true" />
      <div className="container-frame relative">
        <div className="flex items-center gap-4">
          <span className="label text-red">Error</span>
          <span className="h-px w-8 bg-line-strong" />
          <span className="eyebrow">The archive hit a fault</span>
        </div>
        <h1 className="mt-6 font-display text-[clamp(3.6rem,12vw,11rem)] leading-[0.82]">
          <span className="metal-text">SOMETHING</span>
          <br />
          <span className="text-bone">BROKE FORM.</span>
        </h1>
        <p className="mt-7 max-w-lg text-sm leading-relaxed text-[#b7b3a9] sm:text-base">
          A client-side error interrupted this page. Your saved favorites are still in local storage. Retry the page,
          or return to the archive and navigate from there.
        </p>
        {error.digest ? (
          <p className="mt-4 text-[0.52rem] uppercase tracking-[0.16em] text-muted">Reference: {error.digest}</p>
        ) : null}
        <div className="mt-8 flex ¶»§q«^