"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { countResults, searchAll, searchSuggestions, type SearchEntry, type SearchGroup } from "@/lib/search";
import { useUIStore } from "@/lib/ui-store";
import { ArrowRight, CloseIcon, CommandIcon, SearchIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

const groupOrder: SearchGroup[] = ["Athletes", "Programs", "Exercises", "Eras"];

const quickLinks = [
  { href: "/legends", label: "Legends", meta: "11 profiles" },
  { href: "/training", label: "Training", meta: "21 programs" },
  { href: "/exercises", label: "Exercises", meta: "48 movements" },
  { href: "/history", label: "History", meta: "6 eras" },
  { href: "/favorites", label: "Favorites", meta: "Saved" },
];

export function SearchOverlay() {
  const open = useUIStore((state) => state.searchOpen);
  const close = useUIStore((state) => state.closeSearch);
  const openSearch = useUIStore((state) => state.openSearch);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const groups = useMemo(() => searchAll(query), [query]);
  const hasQuery = query.trim().length >= 2;
  const total = countResults(groups);

  cons¶»§q«^