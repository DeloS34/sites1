import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { HistoryTimeline } from "@/components/history/HistoryTimeline";

export const metadata: Metadata = {
  title: "History",
  description:
    "Six eras of bodybuilding history, from the early physical-culture pioneers through the Golden Era, Arnold Era, 1990s, modern era, and the influencer present.",
  alternates: { canonical: "/history" },
};

export default function HistoryPage() {
  return (
    <>
      <PageIntro
        index="04"
        eyebrow="The timeline"
        title={"SIX ERAS.\nONE EVOLUTION."}
        description="A contest history, a training history, and a media history at once. Follow how the physique moved from stage spectacle to global sport to algorithmic content."
        meta={[
          { label: "Periods", value: "06" },
          { label: "Span", value: "1900–Now" },
          { label: "Focus", value: "Culture" },
          { label: "Sources", value: "Linked" },
        ]}
        breadcrumb={[{ href: "/history", label: "History" }]}
      />

      <HistoryTimeline />
    </>
  );
}
