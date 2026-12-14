"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <CssBarbell />,
});

function CssBarbell({ className }: { className?: string }) {
  const sizes = [16, 14, 12.5, 11];
  return (
    <div className={cn("absolute inset-0 flex items-center justify-center", className)} aria-hidden="true">
      <div className="relative h-[38vw] max-h-[380px] w-[94vw] max-w-[1200px] -translate-y-[12vh] rotate-[-4deg] lg:translate-y-0">
        <div className="absolute left-1/2 top-1/2 h-[3px] w-full -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#33322e] via-[#f2efe6] to-[#33322e] shadow-[0_0_30px_rgba(242,239,230,0.25)]" />
        <div className="absolute left-1/2 top-1/2 h-[9px] w-[62%] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-[#4c4b47] via-[#dad6cc] to-[#3a3935] opacity-80" />
        {["left", "right"].map((side) =>
          sizes.map((size, i) => (
            <div
              key={`${side}-${i}`}
              className="absolute top-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-white/25"
              style={{
                [side]: `${7.5 - i * 2.1}%`,
                width: `${size}%`,
                aspectRatio: "1",
                background:
                  "radial-gradient(circle at 34% 28%, #fbfaf5 0%, #d8d4ca 30%, #¶»§q«^