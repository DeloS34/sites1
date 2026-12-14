import type { MetadataRoute } from "next";
import { athletes } from "@/data/athletes";
import { programs } from "@/data/programs";
import { exercises } from "@/data/exercises";
import { siteMeta } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteMeta.url.replace(/\/$/, "");
  const now = new Date();
  const staticRoutes = ["", "/legends", "/training", "/exercises", "/history", "/builder", "/my-programs", "/about"];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: now,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.7,
    })),
    ...athletes.map((athlete) => ({
      url: `${base}/legends/${athlete.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...programs.map((program) => ({
      url: `${base}/training/${program.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...exercises.map((exercise) => ({
      url: `${base}/exercises/${exercise.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
