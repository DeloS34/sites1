import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { FavoritesView } from "@/components/favorites/FavoritesView";

export const metadata: Metadata = {
  title: "Favorites",
  description: "Your locally saved Iron Legends athletes, training programs, and exercises.",
  robots: { index: false, follow: false },
};

export default function FavoritesPage() {
  return (
    <>
      <PageIntro
        index="05"
        eyebrow="Your archive"
        title={"SAVED FOR\nSTUDY."}
        description="A personal reading list of legends, programs, and movements. Kept in your browser — no account, no server, no tracking."
        meta={[
          { label: "Storage", value: "Local" },
          { label: "Account", value: "None" },
          { label: "Sync", value: "Off" },
          { label: "Privacy", value: "Private" },
        ]}
        breadcrumb={[{ href: "/favorites", label: "Favorites" }]}
      />
      <FavoritesView />
    </>
  );
}
