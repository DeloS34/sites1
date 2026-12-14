"use client";

import { useLanguage } from "@/lib/i18n/context";

/** Renders a canonical English string in the active language. For server pages. */
export function Tx({ en, className }: { en: string; className?: string }) {
  const { t } = useLanguage();
  return <span className={className}>{t(en)}</span>;
}
