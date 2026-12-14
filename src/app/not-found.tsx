import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[88svh] items-center overflow-hidden pb-20 pt-32">
      <div className="pointer-events-none absolute inset-0 vignette" aria-hidden="true" />
      <div className="container-frame relative">
        <div className="flex items-center gap-4">
          <span className="label text-red">404</span>
          <span className="h-px w-8 bg-line-strong" />
          <span className="eyebrow">Page off the platform</span>
        </div>
        <h1 className="mt-6 font-display text-[clamp(4rem,14vw,13rem)] leading-[0.8]" aria-label="Not in the archive">
          <span className="metal-text">NOT IN</span>
          <br />
          <span className="text-bone">THE ARCHIVE.</span>
        </h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <p className="max-w-lg text-sm leading-relaxed text-[#b7b3a9] sm:text-base">
            This URL does not match a legend, program, exercise, era, or page in the archive. The link may be old, or
            the address may have a typo. Start from one of the entry points below.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">
              <span>Back to the archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link hr¶»§q«^