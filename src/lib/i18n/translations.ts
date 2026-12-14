export type Lang = "en" | "ru";

/**
 * Centralised translation table. Keys are the canonical English source
 * strings used across the application; `tr()` returns the Russian
 * equivalent when the active language is `ru`, otherwise the English
 * source. Long-form editorial body copy (biographies, exercise coaching
 * text) is authored in English in the data layer; all interface chrome,
 * headings, labels, filters, builder, dashboard and notifications are
 * covered by this table.
 */
export const RU: Record<string, string> = {
  // Navigation / header
  Legends: "Легенды",
  Training: "Тренировки",
  Exercises: "Упражнения",
  History: "История",
  Builder: "Конструктор",
  Search: "Поиск",
  Favorites: "Избранное",
  "Your favorites": "Ваше избранное",
  "Search everything": "Поиск по архиву",
  "Search archive": "Поиск по архиву",
  "Open search": "Открыть поиск",
  "Close search": "Закрыть поиск",
  "Open menu": "Открыть меню",
  "Close menu": "Закрыть меню",
  "Site menu": "Меню сайта",
  "Primary": "Основная навигация",
  "Mobile": "Мобильная навигация",
  "Breadcrumb": "Хлебные крошки",
  Home: "Главная",
  "Skip to content": "Перейти к содержанию",
  "Iron Legends — home": "Iron Legends — главная",
���q�^