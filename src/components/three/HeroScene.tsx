"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function ChromePlate({
  position,
  radius,
  thickness,
  dark = false,
  accent = false,
}: {
  position: [number, number, number];
  radius: number;
  thickness: number;
  dark?: boolean;
  accent?: boolean;
}) {
  return (
    <group position={position} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[radius, radius, thickness, 72]} />
        <meshStandardMaterial
          color={dark ? "#4a4945" : "#d6d2c8"}
          metalness={1}
          roughness={dark ? 0.3 : 0.14}
        />
      </mesh>
      <mesh position={[0, thickness / 2 + 0.002, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius * 0.42, radius * 0.99, 72]} />
        <meshStandardMaterial
          color={accent ? "#8f211c" : dark ? "#5d5c57" : "#efebe1"}
          metalness={1}
          roughness={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, -thickness / 2 - 0.002, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius * 0.42, radius * 0.99, 72]} />
        <meshStandardMaterial
          color={dark ? "#3c3b37" : "#b9b5ab"}
          metalness={1}
          roughness={0.24}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh>
  ¶»§q«^