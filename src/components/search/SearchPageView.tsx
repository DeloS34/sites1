"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { countResults, searchAll, searchSuggestions, type SearchGroup } from "@/lib/search";
import { ArrowRight, CloseIcon, SearchIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

const groupOrder: SearchGroup[] = ["Athletes", "Programs", "Exercises", "Eras"];

export function SearchPageView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [submitted, setSubmitted] = useState(searchParams.get("q") ?? "");

  const groups = useMemo(() => searchAll(query), [query]);
  const total = countResults(groups);
  const hasQuery = query.trim().length >= 2;

  const submit = (value: string) => {
    setSubmitted(value);
    const params = new URLSearchParams();
    if (value.trim()) params.set("q", value.trim());
    router.replace(params.toString() ? `/search?${params.toString()}` : "/search", { scroll: false });
  };

  return (
    <section className="section-space">
      <div className="container-frame">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submit(query);
          }}
          className="relative border-b border-line-strong pb-5"
          role="search"
        >
          <label htmlFor="search-page-input" className="eyebrow mb-4 block text-red">
       ¶»§q«^