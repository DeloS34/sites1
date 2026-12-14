import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function pad(value: number, size = 2) {
  return String(value).padStart(size, "0");
}

export function formatCount(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function slugToTitle(slug: string) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function readingTime(words: string[]) {
  const count = words.join(" ").split(/\s+/).length;
  return `${Math.max(1, Math.round(count / 220))} min read`;
}
