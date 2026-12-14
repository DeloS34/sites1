import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { DashboardView } from "@/components/builder/DashboardView";

export const metadata: Metadata = {
  title: "Training Today",
  description:
    "Today's workout from your saved programs. Mark exercises complete, log weights and reps, use the rest timer, and review history, personal records, and weekly statistics.",
  alternates: { canonical: "/dashboard" },
  robots: { index: false, follow: true },
};

export default function DashboardPage() {
  return (
    <>
      <PageIntro
        index="10"
        eyebrow="Daily training"
        title={"TRAIN\nTODAY."}
        description="Your workout journal, today's session, personal records, and weekly rhythm — all stored locally in this browser."
        meta={[
          { label: "Storage", value: "Local" },
          { label: "Account", value: "None" },
          { label: "Sync", value: "Off" },
          { label: "Privacy", value: "Private" },
        ]}
        breadcrumb={[{ href: "/dashboard", label: "Today" }]}
      />
      <DashboardView />
    </>
  );
}
