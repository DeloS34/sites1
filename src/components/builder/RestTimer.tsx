"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/context";

const PRESETS = [60, 90, 120, 180];

function fmt(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function RestTimer() {
  const { t } = useLanguage();
  const [total, setTotal] = useState(90);
  const [left, setLeft] = useState(90);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = window.setInterval(() => {
      setLeft((value) => {
        if (value <= 1) {
          setRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [running]);

  const choose = (seconds: number) => {
    setTotal(seconds);
    setLeft(seconds);
    setRunning(false);
  };

  return (
    <div className="border border-line bg-coal p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow text-bone">{t("Rest timer")}</p>
        <span className={cn("text-[0.5rem] uppercase tracking-[0.14em]", left === 0 ? "text-red" : "text-muted")} role="status" aria-live="polite">
          {left === 0 ? ¶»§q«^