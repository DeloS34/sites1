import type { Equipment, Exercise, MotionPattern } from "@/data/types";
import { cn } from "@/lib/utils";

type Point = [number, number];

type Pose = {
  hip: Point;
  shoulder: Point;
  head: Point;
  elbow: Point;
  hand: Point;
  knee: Point;
  ankle: Point;
};

type Archetype =
  | "bench"
  | "incline"
  | "fly"
  | "pushup"
  | "hang"
  | "row"
  | "overhead"
  | "lateral"
  | "curl"
  | "pushdown"
  | "dip"
  | "squat"
  | "hinge"
  | "legpress"
  | "lunge"
  | "legextension"
  | "calf"
  | "hangingcore"
  | "crunch"
  | "rollout"
  | "twist"
  | "shrug"
  | "carry"
  | "wrist";

const P = (
  hip: Point,
  shoulder: Point,
  head: Point,
  elbow: Point,
  hand: Point,
  knee: Point,
  ankle: Point,
): Pose => ({ hip, shoulder, head, elbow, hand, knee, ankle });

const POSES: Record<Archetype, { start: Pose; end: Pose; bar?: "top" | "hands" | "shoulders" | "floor"; floor?: boolean }> = {
  bench: {
    start: P([70, 160], [134, 142], [156, 138], [112, 112], [126, 78], [54, 112], [40, 168]),
    end: P([70, 160], [134, 142], [156, 138], [142, 116], [142, 76], [54, 112], [40, 168]),
    bar: "hands",
  },
  incline: {
    start: P([66, 164], [128, 124], [150, 114], [108, 96], [120, 62], [50, 122], [38, 176]),
    end: P([66, 164], [128, 124], [150, 114], [136, 104], [144, 64], [50, 122], [38, 176]),
    bar: "hands",
  },
  fly: {
    start: P([70, 160], [132, 140], [154, 134], [102, 112], [92, 80], [54, 112], [40, 168]),
    end: P([70, 160], [132, 140], [154, 134], [1¶»§q«^