"use client";

import * as React from "react";
import { Info, SlidersHorizontal } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { Button, useToast } from "@/components/ui";
import { SwipeDeck, DeckSkeleton } from "@/components/profile/swipe-deck";
import { FilterSheet } from "@/components/profile/filter-sheet";
import { api, type DiscoverFilters } from "@/services/api";
import type { PublicProfile } from "@/types";

const FREE_DAILY_LIKES = 25;

export default function DiscoverPage() {
  const { toast } = useToast();
  const [profiles, setProfiles] = React.useState<PublicProfile[] | null>(null);
  const [filters, setFilters] = React.useState<Partial<DiscoverFilters>>({});
  const [filtersOpen, setFiltersOpen] = React.useState(false);
  const [likesUsed, setLikesUsed] = React.useState(0);
  const [history, setHistory] = React.useState<PublicProfile[]>([]);

  React.useEffect(() => {
    let active = true;
    setProfiles(null);
    api.getDiscoverable(filters).then((result) => {
      if (active) setProfiles(result);
    });
    return () => {
      active = false;
    };
  }, [filters]);

  const remaining = Math.max(FREE_DAILY_LIKES - likesUsed, 0);

  const handleDecision = (profile: PublicProfile, decision: "like" | "pass") => {
    if (decision === "like") setLikesUsed((n) => n + 1);
    setHistory((h) => [...h, profile]);
  };

  const handleLikeBlocked = () => {
    toast({
      tone: "warning",
      title: "Daily like limit reached",
      description: "Upgrade to Premium for more likes, or come back tomorrow.",
    });
  };

  const handleUndo = () => {
    setLikesUsed((n) => Math.max(0, n - 1));
    toast({ tone: "info", title: "Undone", description: "That profile is back in your deck." });
  };

  return (
    <>
      <TopBar
        title="Discover"
        subtitle={`${remaining} of ${FREE_DAILY_LIKES} likes left today`}
        right={
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Open filters"
            onClick={() => setFiltersOpen(true)}
          >
            <SlidersHorizontal className="h-5 w-5" />
          </Button>
        }
      />

      <div className="px-4 py-6 sm:px-6">
        <div className="mb-4 flex items-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-xs font-medium text-primary">
          <Info className="h-4 w-4 shrink-0" />
          Likes are only sent when you approve them. SWAP never likes anyone automatically.
        </div>

        <div className="flex justify-center">
          {profiles === null ? (
            <DeckSkeleton />
          ) : (
            <SwipeDeck
              profiles={profiles}
              onDecision={handleDecision}
              onUndo={handleUndo}
              onLikeBlocked={handleLikeBlocked}
              canUndo={history.length > 0}
              canLike={remaining > 0}
            />
          )}
        </div>
      </div>

      <FilterSheet
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        initial={filters}
        onApply={(next) => setFilters(next)}
      />
    </>
  );
}
