"use client";

import { useLanguage } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      className={cn("flex items-center border border-line", className)}
      role="group"
      aria-label={t("Switch language")}
    >
      {(["en", "ru"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLang(option)}
          aria-pressed={lang === option}
          aria-label={`${t("Switch language")}: ${option === "en" ? t("English") : t("Russian")}`}
          className={cn(
            "flex h-10 min-w-10 items-center justify-center px-2 text-[0.58rem] font-bold uppercase tracking-[0.12em] transition-colors",
            lang === option ? "bg-bone text-ink" : "text-muted hover:text-bone",
          )}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
