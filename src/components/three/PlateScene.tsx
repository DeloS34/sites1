"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const TICKS = Array.from({ length: 32 }, (_, i) => ({
  angle: (i / 32) * Math.PI * 2,
  long: i % 4 === 0,
}));

function Plate() {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const drag = useRef({ active: false, lastX: 0, velocity: 0.004, hovering: false });
  const { gl } = useThree();

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (!drag.current.active) return;
      const delta = event.clientX - drag.current.lastX;
      drag.current.lastX = event.clientX;
      drag.current.velocity += delta * 0.00035;
      drag.current.velocity = THREE.MathUtils.clamp(drag.current.velocity, -0.12, 0.12);
    };
    const onUp = () => {
      drag.current.active = false;
      gl.domElement.style.cursor = drag.current.hovering ? "grab" : "default";
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [gl]);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (!drag.current.active) {
      drag.current.velocity = THREE.MathUtils.damp(drag.current.velocity, 0.0038, 1.4, delta);
    }¶»§q«^