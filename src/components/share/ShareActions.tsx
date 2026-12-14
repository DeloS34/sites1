"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LinkIcon, ShareIcon, TelegramIcon, XIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

type ShareActionsProps = {
  title?: string;
  text?: string;
  url?: string;
  compact?: boolean;
  className?: string;
};

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const input = document.createElement("textarea");
    input.value = value;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(input);
    return copied;
  }
}

export function ShareActions({
  title = "Iron Legends â€” The Archive of Strength",
  text = "An editorial archive of bodybuilding history, training, and movement.",
  url,
  compact = false,
  className,
}: ShareActionsProps) {
  const pathname = usePathname();
  const [status, setStatus] = useState("");
  const [href, setHref] = useState("");

  useEffect(() => {
    const target = url ?? `${window.location.origin}${pathname}${window.location.search}`;
    setHref(target);
  }, [pathname, url]);

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 3200);
    return () => window.clearTimeout(timer);
  }, [sta¶»§q«^