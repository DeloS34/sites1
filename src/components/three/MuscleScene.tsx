"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, OrbitControls } from "@react-three/drei";

export type MusclePart =
  | "chest"
  | "lats"
  | "delts"
  | "biceps"
  | "triceps"
  | "forearms"
  | "quads"
  | "hamstrings"
  | "glutes"
  | "calves"
  | "abs"
  | "traps";

type Tone = "primary" | "secondary" | "neutral";

const COLORS: Record<Tone, { color: string; emissive: string; intensity: number }> = {
  primary: { color: "#c5322a", emissive: "#7a1712", intensity: 0.65 },
  secondary: { color: "#d7b578", emissive: "#6b4d16", intensity: 0.4 },
  neutral: { color: "#77736a", emissive: "#000000", intensity: 0 },
};

function Part({
  tone,
  position,
  scale,
  rotation,
  children,
}: {
  tone: Tone;
  position: [number, number, number];
  scale?: [number, number, number];
  rotation?: [number, number, number];
  children: React.ReactNode;
}) {
  const c = COLORS[tone];
  return (
    <mesh position={position} scale={scale} rotation={rotation} castShadow receiveShadow>
      {children}
      <meshStandardMaterial
        color={c.color}
        emissive={c.emissive}
        emissiveIntensity={c.intensity}
        metalness={0.35}
        roughness={0.45}
      />
    </mesh>
  );
}

function bothSides<T>(render: (side: 1 | -1) => T): [T, T] {
  return [render(1), render(-1)];
}

export default function MuscleScene({
  primary,
  secondary,
  frameloop = "always",
}: {
  primary: MusclePart[];
  secondary:¶»§q«^