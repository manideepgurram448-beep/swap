"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProfilePhoto } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Tappable photo carousel used on profile cards and the profile detail page.
 * Falls back to a branded gradient if a photo fails to load.
 */
export function PhotoCarousel({
  photos,
  name,
  className,
  showDots = true,
  overlay = false,
  priority = false,
}: {
  photos: ProfilePhoto[];
  name: string;
  className?: string;
  showDots?: boolean;
  /** Adds a bottom scrim so overlaid text stays readable. */
  overlay?: boolean;
  priority?: boolean;
}) {
  const [index, setIndex] = React.useState(0);
  const [failed, setFailed] = React.useState<Record<string, boolean>>({});
  const count = photos.length || 1;
  const safeIndex = Math.min(index, count - 1);
  const current = photos[safeIndex];

  const go = (delta: number) => {
    setIndex((i) => (i + delta + count) % count);
  };

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-secondary", className)}>
      {current && !failed[current.id] ? (
        <Image
          key={current.id}
          src={current.url}
          alt={`${name} — photo ${safeIndex + 1}`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 480px"
          className="object-cover"
          onError={() =>
            setFailed((prev) => ({ ...prev, [current.id]: true }))
          }
          unoptimized
        />
      ) : (
        <div className="brand-gradient flex h-full w-full items-center justify-center">
          <span className="text-4xl font-extrabold text-white/90">
            {name.charAt(0).toUpperCase()}
          </span>
        </div>
      )}

      {overlay && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />
      )}

      {count > 1 && (
        <>
          {/* Segmented progress bar (Tinder-style) */}
          {showDots && (
            <div className="absolute inset-x-3 top-3 flex gap-1.5">
              {photos.map((p, i) => (
                <span
                  key={p.id}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors",
                    i === safeIndex ? "bg-white" : "bg-white/35",
                  )}
                />
              ))}
            </div>
          )}

          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            className="absolute left-0 top-0 h-full w-1/3 cursor-pointer"
          />
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            className="absolute right-0 top-0 h-full w-1/3 cursor-pointer"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 flex w-1/3 items-center justify-start pl-3 opacity-0 transition-opacity hover:opacity-100">
            <ChevronLeft className="h-6 w-6 text-white drop-shadow" />
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex w-1/3 items-center justify-end pr-3 opacity-0 transition-opacity hover:opacity-100">
            <ChevronRight className="h-6 w-6 text-white drop-shadow" />
          </div>
        </>
      )}
    </div>
  );
}
