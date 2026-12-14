"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const SpinPlate = dynamic(() => import("./PlateScene"), { ssr: false, loading: () => null });

function CssPlate() {
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <div className="relative aspect-square w-[72%] max-w-[460px] rounded-full border border-white/25 bg-[radial-gradient(circle_at_34%_28%,#fbf9f3,#c9c5ba_34%,#6b6963_62%,#1c1c19_84%)] shadow-[0_40px_120px_rgba(0,0,0,0.6),inset_0_0_60px_rgba(0,0,0,0.45)]">
        <div className="absolute inset-[28%] rounded-full border border-white/25 bg-[radial-gradient(circle_at_40%_30%,#44433e,#151513_70%)] shadow-[inset_0_0_30px_rgba(0,0,0,0.8)]" />
        <div className="absolute inset-[38%] rounded-full border border-red/60 bg-[radial-gradient(circle,#c5322a_0%,#8f211c_65%,#3a1210_100%)]" />
        <div className="absolute inset-[8%] rounded-full border border-white/10" />
        <div className="absolute inset-[16%] rounded-full border border-white/10" />
      </div>
    </div>
  );
}

export function Plate3D() {
  const [supported, setSupported] = useState<boolean | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      setSupported(Boolean(gl));
    } catch ¶»§q«^