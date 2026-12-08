import * as React from "react";
import { cn } from "@/lib/utils";

export function Progress({
  value,
  className,
  tone = "primary",
}: {
  /** 0–1 */
  value: number;
  className?: string;
  tone?: "primary" | "success" | "warning";
}) {
  const pct = Math.round(Math.min(Math.max(value, 0), 1) * 100);
  const tones = {
    primary: "bg-primary",
    success: "bg-success",
    warning: "bg-warning",
  };
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("h-2 w-full overflow-hidden rounded-full bg-surface-muted", className)}
    >
      <div
        className={cn("h-full rounded-full transition-all duration-500", tones[tone])}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function ProgressSteps({
  steps,
  current,
  className,
}: {
  steps: { id: string; title: string }[];
  current: number;
  className?: string;
}) {
  return (
    <ol className={cn("flex items-center gap-2", className)}>
      {steps.map((step, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={step.id} className="flex flex-1 items-center gap-2">
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors",
                done && "bg-primary text-white",
                active && "bg-primary text-white ring-4 ring-primary/15",
                !done && !active && "bg-surface-muted text-faint",
              )}
            >
              {index + 1}
            </span>
            {index < steps.length - 1 && (
              <span
                className={cn(
                  "h-0.5 flex-1 rounded-full",
                  done ? "bg-primary" : "bg-border",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

/** Small numeric badge (likes remaining, unread counters…). */
export function Counter({
  children,
  tone = "primary",
  className,
}: {
  children: React.ReactNode;
  tone?: "primary" | "danger" | "neutral";
  className?: string;
}) {
  const tones = {
    primary: "bg-primary text-white",
    danger: "bg-danger text-white",
    neutral: "bg-surface-muted text-muted",
  };
  return (
    <span
      className={cn(
        "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold leading-5",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
