"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { athleteById } from "@/data/athletes";
import { exerciseById } from "@/data/exercises";
import { SPLIT_LABELS } from "@/data/types";
import { GOAL_LABELS, type BuilderProgram } from "@/lib/builder/types";
import { programExerciseCount } from "@/lib/builder/engine";
import { CloseIcon, DownloadIcon } from "@/components/ui/Icons";
import { useLanguage } from "@/lib/i18n/context";

type StoryCardButtonProps = {
  program: BuilderProgram;
  className?: string;
};

const WIDTH = 1080;
const HEIGHT = 1920;

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth || !line) {
      line = next;
    } else {
      lines.push(line);
      line = word;
    }
    if (lines.length >= maxLines) break;
  }
  if (line && lines.length < maxLines) lines.push(line);
  return lines;
}

function drawCard(canvas: HTMLCanvasElement, program: BuilderProgram) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  const background = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  background.addColorStop(0, "#161513");
  background.addColorStop(0.48, "#080808");
  background.addColorStop(1, "#0e0d0b");
  c¶»§q«^