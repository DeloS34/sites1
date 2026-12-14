"use client";

import Link from "next/link";
import { BrandMark } from "@/components/ui/Brand";
import { ExternalIcon } from "@/components/ui/Icons";
import { AuthorLinks } from "@/components/layout/AuthorLinks";
import { ShareActions } from "@/components/share/ShareActions";
import { stats } from "@/data";
import { siteConfig } from "@/lib/site";
import { useLanguage } from "@/lib/i18n/context";

const columns = [
  {
    title: "The Archive",
    links: [
      { href: "/legends", label: "Legends" },
      { href: "/training", label: "Training programs" },
      { href: "/exercises", label: "Exercise library" },
      { href: "/history", label: "History" },
    ],
  },
  {
    title: "Build",
    links: [
      { href: "/builder", label: "Program builder" },
      { href: "/my-programs", label: "My programs" },
      { href: "/dashboard", label: "Training today" },
      { href: "/favorites", label: "Your favorites" },
      { href: "/search", label: "Search everything" },
    ],
  },
  {
    title: "Explore",
    links: [
      { href: "/builder", label: "Build your program" },
      { href: "/about", label: "About the project" },
      { href: "/favorites", label: "Saved for study" },
    ],
  },
];

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-coal">
      <div className="container-frame py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          ¶»§q«^