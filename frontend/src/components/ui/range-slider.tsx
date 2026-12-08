"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

function Thumb() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-primary bg-white shadow-[0_2px_8px_rgba(229,45,79,0.35)]"
    />
  );
}

const trackClass =
  "pointer-events-none absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full";
const rangeClass =
  "absolute inset-0 w-full appearance-none bg-transparent focus:outline-none " +
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer " +
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:cursor-pointer";

export function RangeSlider({
  min,
  max,
  step = 1,
  value,
  onChange,
  formatValue,
  className,
}: {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (v: number) => void;
  formatValue?: (v: number) => string;
  className?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className={cn("space-y-2", className)}>
      <div className="relative h-5">
        <span className={cn(trackClass, "left-0 right-0 bg-border-strong")} />
        <span
          className={cn(trackClass, "left-0 bg-primary")}
          style={{ width: `${pct}%` }}
        />
        <Thumb />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-label="Value"
          onChange={(e) => onChange(Number(e.target.value))}
          className={rangeClass}
        />
      </div>
      {formatValue && (
        <p className="text-center text-sm font-semibold text-ink">
          {formatValue(value)}
        </p>
      )}
    </div>
  );
}

export function DualRangeSlider({
  min,
  max,
  step = 1,
  valueMin,
  valueMax,
  onChange,
  formatValue,
  className,
}: {
  min: number;
  max: number;
  step?: number;
  valueMin: number;
  valueMax: number;
  onChange: (next: { min: number; max: number }) => void;
  formatValue?: (lo: number, hi: number) => string;
  className?: string;
}) {
  const [lo, hi] = [valueMin, valueMax];
  const leftPct = ((lo - min) / (max - min)) * 100;
  const rightPct = ((hi - min) / (max - min)) * 100;

  return (
    <div className={cn("space-y-2", className)}>
      <div className="relative h-5">
        <span className={cn(trackClass, "left-0 right-0 bg-border-strong")} />
        <span
          className={cn(trackClass, "bg-primary")}
          style={{ left: `${leftPct}%`, width: `${rightPct - leftPct}%` }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-primary bg-white shadow-md"
          style={{ left: `calc(${rightPct}% - 10px)` }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-primary bg-white shadow-md"
          style={{ left: `${leftPct}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={lo}
          aria-label="Minimum"
          onChange={(e) => {
            const next = Math.min(Number(e.target.value), hi - step);
            onChange({ min: next, max: hi });
          }}
          className={rangeClass}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={hi}
          aria-label="Maximum"
          onChange={(e) => {
            const next = Math.max(Number(e.target.value), lo + step);
            onChange({ min: lo, max: next });
          }}
          className={rangeClass}
        />
      </div>
      {formatValue && (
        <p className="text-center text-sm font-semibold text-ink">
          {formatValue(lo, hi)}
        </p>
      )}
    </div>
  );
}
