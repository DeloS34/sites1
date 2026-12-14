import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { MyProgramsView } from "@/components/builder/MyProgramsView";

export const metadata: Metadata = {
  title: "My Programs",
  description:
    "Open, duplicate, delete, and share the training programs saved in this browser. Local-first, with no account and no cloud copy.",
  alternates: { canonical: "/my-programs" },
};

export default function MyProgramsPage() {
  return (
    <>
      <PageIntro
        index="09"
        eyebrow="Local archive"
        title={"MY\nPROGRAMS."}
        description="Every program you save lives in this browser. Open a draft to keep editing, duplicate it as a new experiment, or encode it into a share link that works without a backend."
        meta={[
          { label: "Storage", value: "Local" },
          { label: "Sync", value: "None" },
          { label: "Sharing", value: "URL" },
          { label: "Export", value: "Print / PNG" },
        ]}
        breadcrumb={[{ href: "/my-programs", label: "My programs" }]}
      />
      <MyProgramsView />
    </>
  );
}
