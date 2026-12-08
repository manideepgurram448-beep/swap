"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Avatar, Counter } from "@/components/ui";
import { cn, relativeTime } from "@/lib/utils";
import type { MatchRecord } from "@/types";

/** Shown when a match exists but no messages have been exchanged yet. */
export const MATCH_GREETING = "You matched — say hello";

/** A single conversation row used by the Matches and Messages lists. */
export function MatchListItem({ match }: { match: MatchRecord }) {
  const hasUnread = match.unreadCount > 0;

  return (
    <Link
      href={`/messages/${match.id}`}
      className={cn(
        "flex items-center gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-surface-muted",
        hasUnread && "bg-secondary/60",
      )}
    >
      <Avatar
        name={match.profile.firstName}
        src={match.profile.photos[0]?.url}
        online={match.profile.isOnline}
        size="lg"
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-bold text-ink">
            {match.profile.firstName}
            <span className="ml-1.5 text-xs font-medium text-muted">
              {match.profile.age}
            </span>
          </p>
          {match.lastMessageAt && (
            <time
              dateTime={match.lastMessageAt}
              className={cn(
                "shrink-0 text-xs",
                hasUnread ? "font-semibold text-primary" : "text-faint",
              )}
            >
              {relativeTime(match.lastMessageAt)}
            </time>
          )}
        </div>

        <div className="mt-0.5 flex items-center justify-between gap-2">
          <p
            className={cn(
              "truncate text-sm",
              hasUnread ? "font-medium text-ink-soft" : "text-muted",
            )}
          >
            {match.lastMessagePreview ?? MATCH_GREETING}
          </p>
          {hasUnread && <Counter>{match.unreadCount}</Counter>}
        </div>
      </div>

      <ChevronRight className="h-4 w-4 shrink-0 text-faint" aria-hidden />
    </Link>
  );
}

/** Horizontal, scrollable strip of new matches. */
export function MatchAvatarStrip({ matches }: { matches: MatchRecord[] }) {
  if (matches.length === 0) return null;

  return (
    <div className="no-scrollbar -mx-1 flex gap-4 overflow-x-auto px-1 pb-1">
      {matches.map((match) => (
        <MatchAvatarRow key={match.id} match={match} />
      ))}
    </div>
  );
}

/** A single centred avatar + first name in the new-matches strip. */
export function MatchAvatarRow({ match }: { match: MatchRecord }) {
  return (
    <Link
      href={`/messages/${match.id}`}
      className="flex w-20 shrink-0 flex-col items-center gap-2 text-center"
    >
      <span className="inline-flex rounded-full ring-2 ring-primary/30">
        <Avatar
          name={match.profile.firstName}
          src={match.profile.photos[0]?.url}
          size="xl"
          ring
        />
      </span>
      <span className="w-full truncate text-xs font-semibold text-ink">
        {match.profile.firstName}
      </span>
    </Link>
  );
}
