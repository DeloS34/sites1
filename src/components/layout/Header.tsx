"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Brand } from "@/components/ui/Brand";
import { CloseIcon, HeartIcon, MenuIcon, SearchIcon } from "@/components/ui/Icons";
import { AuthorLinks } from "@/components/layout/AuthorLinks";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { useLanguage } from "@/lib/i18n/context";
import { useUIStore } from "@/lib/ui-store";
import { useFavoritesStore } from "@/lib/favorites";
import { cn } from "@/lib/utils";

const links = [
  { href: "/legends", label: "Legends", index: "01" },
  { href: "/training", label: "Training", index: "02" },
  { href: "/exercises", label: "Exercises", index: "03" },
  { href: "/history", label: "History", index: "04" },
  { href: "/builder", label: "Builder", index: "05" },
  { href: "/dashboard", label: "Today", index: "06" },
];

export function Header() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const openSearch = useUIStore((state) => state.openSearch);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hydrated = useFavoritesStore((state) => state.hydrated);
  const favorites = useFavoritesStore(
    (state) => state.athletes.length + state.programs.length + state.exercises.length,
  );

  useEffect(() =¶»§q«^