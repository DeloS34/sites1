"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { FavoritesBoot } from "@/components/layout/FavoritesBoot";
import { Intro } from "@/components/layout/Intro";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SearchOverlay } from "@/components/search/SearchOverlay";
import { Grain } from "@/components/ui/Grain";
import { LanguageProvider } from "@/lib/i18n/context";
import type { Lang } from "@/lib/i18n/translations";

export function ClientShell({
  children,
  initialLang = "en",
}: {
  children: React.ReactNode;
  initialLang?: Lang;
}) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <LanguageProvider initialLang={initialLang}>
      <FavoritesBoot />
      <CustomCursor />
      <ScrollProgress />
      <SearchOverlay />
      <Intro />
      <Grain />
      {children}
    </LanguageProvider>
  );
}
