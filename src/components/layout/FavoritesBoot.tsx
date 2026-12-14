"use client";

import { useEffect } from "react";
import { FAVORITES_STORAGE_KEY, useFavoritesStore } from "@/lib/favorites";

export function FavoritesBoot() {
  const hydrate = useFavoritesStore((state) => state.hydrate);

  useEffect(() => {
    hydrate();

    const sync = (event: StorageEvent) => {
      if (event.key === FAVORITES_STORAGE_KEY) {
        useFavoritesStore.setState({ hydrated: false });
        hydrate();
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [hydrate]);

  return null;
}
