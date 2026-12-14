import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/layout/PageIntro";
import { SearchPageView } from "@/components/search/SearchPageView";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Iron Legends athletes, programs, exercises, and eras.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <>
      <PageIntro
        index="06"
        eyebrow="Global search"
        title={"FIND THE\nTHREAD."}
        description="Search the entire archive by name, muscle, method, exercise, or era. The same index powers the quick-search overlay available everywhere with Ctrl/⌘ + K."
        breadcrumb={[{ href: "/search", label: "Search" }]}
      />
      <Suspense
        fallback={
          <div className="section-space">
            <div className="container-frame border border-line bg-panel/30 px-6 py-16 text-center text-xs uppercase tracking-[0.18em] text-muted">
              Loading search…
            </div>
          </div>
        }
      >
        <SearchPageView />
      </Suspense>
    </>
  );
}
