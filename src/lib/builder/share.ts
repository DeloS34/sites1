import LZStringImport from "lz-string";

// lz-string ships a UMD/CJS bundle. Depending on the bundler (browser vs
// Next.js server compilation) the usable codec may sit on the default
// export itself or on its `.default` property. Normalise once so encode
// (client) and decode (server, for /share/[code] and its OG image) agree.
type LZCodec = {
  compressToEncodedURIComponent: (value: string) => string;
  decompressFromEncodedURIComponent: (value: string) => string | null;
  compressToBase64: (value: string) => string;
  decompressFromBase64: (value: string) => string | null;
};

const LZ_CANDIDATES: unknown[] = [
  LZStringImport,
  (LZStringImport as unknown as { default?: unknown })?.default,
  (globalThis as unknown as { LZString?: unknown }).LZString,
];

const LZString: LZCodec =
  LZ_CANDIDATES.find(
    (candidate): candidate is LZCodec =>
      !!candidate &&
      typeof (candidate as LZCodec).compressToBase64 === "function" &&
      typeof (candidate as LZCodec).decompressFromBase64 === "function",
  ) ?? (LZStringImport as unknown as LZCodec);
import { athleteById } from "@/data/athletes";
import { exercises } from "@/data/exercises";
import { ACCESS_OPTIONS, GOALS, MAX_DAYS, MIN_DAYS, type Access, type BuilderDay, type BuilderProgram, type Goal } from "./types";
import { LEVELS, SPLITS } from "@/data/types";

const exerciseIndex = new Map(exercises.map((exercise, index) => [exercise.id, index]));

type CompactExercise = [number, string, string, string];
type ¶»§q«^