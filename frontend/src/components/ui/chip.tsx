"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function SelectableChip({
  label,
  emoji,
  selected,
  onClick,
  className,
}: {
  label: string;
  emoji?: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.97]",
        selected
          ? "border-primary bg-secondary text-primary"
          : "border-border-strong bg-white text-ink-soft hover:border-primary/40 hover:bg-surface-muted",
        className,
      )}
    >
      {emoji && <span aria-hidden>{emoji}</span>}
      <span>{label}</span>
      {selected && <Check className="h-3.5 w-3.5" />}
    </button>
  );
}
