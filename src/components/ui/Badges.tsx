"use client";

import type { ProgramStatus } from "@/data/types";
import { useLanguage } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

const labels: Record<ProgramStatus, string> = {
  verified: "Verified",
  reconstructed: "Reconstructed",
  "commonly-attributed": "Commonly attributed",
};

const classes: Record<ProgramStatus, string> = {
  verified: "badge-verified",
  reconstructed: "badge-reconstructed",
  "commonly-attributed": "badge-commonly-attributed",
};

export function StatusBadge({ status, className }: { status: ProgramStatus; className?: string }) {
  const { t } = useLanguage();
  return (
    <span className={cn("badge-status", classes[status], className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {t(labels[status])}
    </span>
  );
}

export function Chip({
  children,
  className,
  active = false,
}: {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
}) {
  return (
    <span className={cn("chip", active && "border-bone/60 text-bone", className)}>{children}</span>
  );
}
