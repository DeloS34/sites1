import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { BuilderWizard } from "@/components/builder/BuilderWizard";
import { decodeProgram } from "@/lib/builder/share";

export const metadata: Metadata = {
  title: "Program Builder",
  description:
    "Build a training week from the Iron Legends exercise library. Choose a goal, schedule, level, and equipment, or start from a legend-inspired approach. Edit, save, share, print, and export a story card.",
  alternates: { canonical: "/builder" },
  openGraph: {
    title: "Program Builder â€” Iron Legends",
    description: "Four steps. Forty-eight movements. A week you can edit, save, share, and print.",
    url: "/builder",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Program Builder â€” Iron Legends",
    description: "Four steps. Forty-eight movements. A week you can edit, save, share, and print.",
  },
};

type SearchParams = { share?: string; load?: string };

export default async function BuilderPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const { share, load } = await searchParams;
  const initialProgram = share ? decodeProgram(share) : null;

  return (
    <>
      <PageIntro
        index="08"
        eyebrow="The program builder"
        title={"BUILD YOUR\nPROGRAM."}
        description="A four-step constructor that turns the movement library into a structured week. Choose the goal, days, level, and equipme¶»§q«^