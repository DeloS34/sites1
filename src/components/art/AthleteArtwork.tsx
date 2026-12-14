import type { Athlete } from "@/data/types";
import { cn } from "@/lib/utils";

const TONE_STOPS = {
  chalk: ["#f4f1e8", "#cbc7bb", "#77746c", "#3a3935"],
  chrome: ["#ffffff", "#dedbd1", "#8a877f", "#34332f"],
  ember: ["#f7f3e9", "#d8c7b0", "#8d6a58", "#3a2a24"],
  ash: ["#cfcabf", "#96928a", "#5b5953", "#292825"],
} as const;

function hash(value: string) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function Motif({ motif, id }: { motif: Athlete["artwork"]["motif"]; id: string }) {
  const stroke = `url(#steel-${id})`;
  switch (motif) {
    case "halo":
      return (
        <g fill="none" stroke={stroke}>
          <circle cx="320" cy="350" r="250" opacity="0.16" />
          <circle cx="320" cy="350" r="205" opacity="0.24" strokeDasharray="1 12" />
          <circle cx="320" cy="350" r="156" opacity="0.4" />
          <path d="M320 100a250 250 0 0 1 250 250" stroke="#c5322a" strokeWidth="2" opacity="0.75" />
          <path d="M120 600h400" opacity="0.2" />
        </g>
      );
    case "beams":
      return (
        <g fill={stroke} opacity="0.2">
          {[-160, -80, 0, 80, 160].map((offset, i) => (
            <path
              key={offset}
              d={`M${300 + offset} 0h${18 + (i % 2) * 14}l${180 + i * 20} 720h-${30 + i * 6}Z`}
              opacity={0.24 - i * 0.025}
            />
          ))}
          <path d="M0 540 640 380v40L0 600¶»§q«^