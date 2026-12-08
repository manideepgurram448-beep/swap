"use client";

import Link from "next/link";
import { BadgeCheck, MapPin } from "lucide-react";
import { Badge, Card } from "@/components/ui";
import { PhotoCarousel } from "./photo-carousel";
import type { PublicProfile } from "@/types";
import { cn } from "@/lib/utils";

export function VerificationBadge({
  status,
  className,
}: {
  status: PublicProfile["verification"];
  className?: string;
}) {
  if (status !== "verified") return null;
  return (
    <Badge tone="verified" className={className}>
      <BadgeCheck className="h-3.5 w-3.5" />
      Verified
    </Badge>
  );
}

export function InterestChips({
  interests,
  max,
  className,
}: {
  interests: PublicProfile["interests"];
  max?: number;
  className?: string;
}) {
  const shown = max ? interests.slice(0, max) : interests;
  const rest = max ? interests.length - shown.length : 0;
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {shown.map((i) => (
        <span
          key={i.id}
          className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur"
        >
          <span aria-hidden>{i.emoji}</span>
          {i.label}
        </span>
      ))}
      {rest > 0 && (
        <span className="inline-flex items-center rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          +{rest}
        </span>
      )}
    </div>
  );
}

/**
 * Discover / swipe card — a full-bleed photo with an overlaid profile summary.
 */
export function ProfileCard({
  profile,
  className,
  priority,
}: {
  profile: PublicProfile;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Card
      className={cn(
        "relative h-full w-full select-none overflow-hidden border-0 p-0 shadow-[var(--shadow-raised)]",
        className,
      )}
    >
      <div className="absolute inset-0">
        <PhotoCarousel
          photos={profile.photos}
          name={profile.firstName}
          overlay
          priority={priority}
        />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-2xl font-extrabold text-white">
                {profile.firstName}
                <span className="ml-2 font-semibold text-white/85">
                  {profile.age}
                </span>
              </h3>
              <VerificationBadge status={profile.verification} />
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white/85">
              <MapPin className="h-3.5 w-3.5" />
              {profile.distanceLabel}
            </p>
            <p className="mt-2 line-clamp-2 max-w-md text-sm text-white/80">
              {profile.bio}
            </p>
            <InterestChips interests={profile.interests} max={3} className="mt-3" />
          </div>

          {profile.isOnline && (
            <span className="shrink-0 rounded-full bg-success/90 px-2.5 py-1 text-xs font-bold text-white">
              Online
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}

/** Compact card used in grids (likes, search results, matches). */
export function ProfileGridCard({
  profile,
  className,
}: {
  profile: PublicProfile;
  className?: string;
}) {
  return (
    <Link
      href={`/profile/${profile.id}`}
      className={cn(
        "group relative block aspect-3/4 overflow-hidden rounded-2xl border border-border bg-secondary shadow-[var(--shadow-card)] transition-transform hover:-translate-y-1",
        className,
      )}
    >
      <PhotoCarousel
        photos={profile.photos}
        name={profile.firstName}
        overlay
        showDots={false}
      />
      <div className="absolute inset-x-0 bottom-0 p-3">
        <p className="flex items-center gap-1.5 text-sm font-bold text-white">
          {profile.firstName}, {profile.age}
          {profile.verification === "verified" && (
            <BadgeCheck className="h-4 w-4 text-white" />
          )}
        </p>
        <p className="truncate text-xs text-white/80">{profile.distanceLabel}</p>
      </div>
    </Link>
  );
}
