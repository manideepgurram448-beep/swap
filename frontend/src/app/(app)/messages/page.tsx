"use client";

import * as React from "react";
import { Search, SearchX } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { SectionTitle } from "@/components/layout/page-header";
import { CardSkeleton, EmptyState, Input } from "@/components/ui";
import { MatchAvatarStrip, MatchListItem } from "@/components/chat/match-list";
import { api } from "@/services/api";
import type { MatchRecord } from "@/types";

export default function MessagesPage() {
  const [matches, setMatches] = React.useState<MatchRecord[] | null>(null);
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    let active = true;
    api.getMatches().then((result) => {
      if (active) setMatches(result);
    });
    return () => {
      active = false;
    };
  }, []);

  const allMatches = matches ?? [];
  const newMatches = allMatches.filter((match) => match.isNewMatch);
  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? allMatches.filter((match) =>
        match.profile.firstName.toLowerCase().includes(normalized),
      )
    : allMatches;

  return (
    <>
      <TopBar title="Messages" />

      <div className="px-4 py-6 sm:px-6">
        <div className="mb-4">
          <label htmlFor="conversation-search" className="sr-only">
            Search conversations by name
          </label>
          <Input
            id="conversation-search"
            type="search"
            placeholder="Search by name"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            leadingIcon={<Search className="h-4 w-4" />}
          />
        </div>

        {matches === null ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {newMatches.length > 0 && (
              <section>
                <SectionTitle>New matches</SectionTitle>
                <MatchAvatarStrip matches={newMatches} />
              </section>
            )}

            <section>
              {filtered.length > 0 ? (
                <div className="space-y-1">
                  {filtered.map((match) => (
                    <MatchListItem key={match.id} match={match} />
                  ))}
                </div>
              ) : normalized ? (
                <EmptyState
                  icon={<SearchX className="h-6 w-6" />}
                  title="No conversations found"
                  description={`No matches named "${query.trim()}". Try a different name.`}
                />
              ) : (
                <EmptyState
                  icon={<SearchX className="h-6 w-6" />}
                  title="No conversations yet"
                  description="Once you match with someone, your conversation will appear here."
                />
              )}
            </section>
          </div>
        )}

        <footer className="mt-8 border-t border-border pt-4">
          <p className="text-center text-xs text-muted">
            Only matched users can message you.
          </p>
        </footer>
      </div>
    </>
  );
}
