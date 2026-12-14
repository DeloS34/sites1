"use client";

import Link from "next/link";
import type { ReactNode } from "react";

export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="brand-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7f5ef" />
          <stop offset="0.45" stopColor="#a6a39a" />
          <stop offset="0.7" stopColor="#56554f" />
          <stop offset="1" stopColor="#e7e4db" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" fill="none" stroke="rgba(242,239,230,0.25)" />
      <path d="M12 35V13h5v22h-5Zm8 0V13h5l7 13V13h4v22h-5L24 22v13h-4Z" fill="url(#brand-steel)" />
      <path d="M38 13h2v22h-2z" fill="#c5322a" />
    </svg>
  );
}

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="group flex items-center gap-3"
      aria-label="Iron Legends â€” home"
      data-cursor="HOME"
    >
      <BrandMark className="h-8 w-8 shrink-0 transition-transform duration-500 group-hover:rotate-90 sm:h-9 sm:w-9" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.15rem] tracking-[0.02em] text-bone sm:text-[1.3rem]">
          IRON LEGENDS
        </span>
        <span className="mt-1 text-[0.42rem] font-semibold uppercase tracking-[0.28em] text-muted sm:text-[0¶»§q«^