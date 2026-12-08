"use client";

import * as React from "react";
import Link from "next/link";
import { HeartOff } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { SectionTitle } from "@/components/layout/page-header";
import { buttonVariants, CardSkeleton, EmptyState } from "@/components/ui";
import { MatchAvatarStrip, MatchListItem } from "@/components/chat/match-list";
import { api } from "@/services/api";
import type { MatchRecord } from "@/types";

export default function MatchesPage() {
  const [matches, setMatches] = React.useState<MatchRecord[] | null>(null);

  React.useEffect(() => {
    let active = true;
    api.getMatches().then((result) => {
      if (active) setMatches(result);
    });
    return () => {
      active = false;
    };
  }, []);

  const newMatches = (matches ?? []).filter((match) => match.isNewMatch);
  const hasMatches = (matches?.length ?? 0) > 0;

  return (
    <>
      <TopBar title="Matches" />

      <div className="px-4 py-6 sm:px-6">
        {matches === null ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        ) : !hasMatches ? (
          <EmptyState
            icon={<HeartOff className="h-6 w-6" />}
            title="No matches yet"
            description="When you and someone else both like each other, you'll match here and can start chatting."
            action={
              <Link href="/discover" className={buttonVariants()}>
                Start discovering
              </Link>
            }
          />
        ) : (
          <div className="space-y-8">
            {newMatches.length > 0 && (
              <section>
                <SectionTitle>New matches</SectionTitle>
                <MatchAvatarStrip matches={newMatches} />
              </section>
            )}

            <section>
              <SectionTitle>Conversations</SectionTitle>
              <div className="space-y-1">
                {matches.map((match) => (
                  <MatchListItem key={match.id} match={match} />
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </>
  );
}
