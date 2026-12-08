"use client";

import * as React from "react";
import { Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { Button, EmptyState, Input, Skeleton } from "@/components/ui";
import { ProfileGridCard } from "@/components/profile/profile-card";
import { DEFAULT_FILTERS, FilterSheet } from "@/components/profile/filter-sheet";
import { api, type DiscoverFilters } from "@/services/api";
import type { PublicProfile } from "@/types";

export default function SearchPage() {
  const [query, setQuery] = React.useState("");
  const [filters, setFilters] = React.useState<DiscoverFilters>(DEFAULT_FILTERS);
  const [results, setResults] = React.useState<PublicProfile[] | null>(null);
  const [filtersOpen, setFiltersOpen] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    setResults(null);
    api.getDiscoverable(filters).then((result) => {
      if (active) setResults(result);
    });
    return () => {
      active = false;
    };
  }, [filters]);

  const loading = results === null;
  const items = results ?? [];

  const trimmed = query.trim().toLowerCase();
  const filtered = trimmed
    ? items.filter(
        (profile) =>
          profile.firstName.toLowerCase().includes(trimmed) ||
          profile.interests.some((interest) =>
            interest.label.toLowerCase().includes(trimmed),
          ),
      )
    : items;

  const ageChanged =
    filters.ageMin !== DEFAULT_FILTERS.ageMin ||
    filters.ageMax !== DEFAULT_FILTERS.ageMax;
  const distanceChanged = filters.maxDistanceKm !== DEFAULT_FILTERS.maxDistanceKm;
  const interestsChanged = filters.interests.length > 0;
  const goalsChanged = filters.relationshipGoals.length > 0;

  const clearAll = () => {
    setQuery("");
    setFilters(DEFAULT_FILTERS);
  };

  return (
    <>
      <TopBar title="Search" subtitle="Find people by name or interest" />

      <div className="space-y-4 px-4 py-6 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <Input
              aria-label="Search by name or interest"
              placeholder="Search by name or interest"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              leadingIcon={<Search className="h-4 w-4" />}
            />
          </div>
          <Button variant="outline" onClick={() => setFiltersOpen(true)}>
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-muted">
            {loading
              ? "Searching…"
              : `${filtered.length} ${filtered.length === 1 ? "person" : "people"}`}
          </p>

          {ageChanged && (
            <FilterChip
              label={`Age ${filters.ageMin}–${filters.ageMax}`}
              onRemove={() =>
                setFilters((prev) => ({
                  ...prev,
                  ageMin: DEFAULT_FILTERS.ageMin,
                  ageMax: DEFAULT_FILTERS.ageMax,
                }))
              }
            />
          )}
          {distanceChanged && (
            <FilterChip
              label={`Within ${filters.maxDistanceKm} km`}
              onRemove={() =>
                setFilters((prev) => ({
                  ...prev,
                  maxDistanceKm: DEFAULT_FILTERS.maxDistanceKm,
                }))
              }
            />
          )}
          {interestsChanged && (
            <FilterChip
              label={`${filters.interests.length} interests`}
              onRemove={() => setFilters((prev) => ({ ...prev, interests: [] }))}
            />
          )}
          {goalsChanged && (
            <FilterChip
              label={`${filters.relationshipGoals.length} goals`}
              onRemove={() =>
                setFilters((prev) => ({ ...prev, relationshipGoals: [] }))
              }
            />
          )}
          {query.trim() && (
            <FilterChip label={`“${query.trim()}”`} onRemove={() => setQuery("")} />
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="aspect-3/4 rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<SearchX className="h-6 w-6" />}
            title="No matching profiles"
            description="Try a different search term or loosen your filters."
            action={
              <Button variant="secondary" onClick={clearAll}>
                Clear search & filters
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filtered.map((profile) => (
              <ProfileGridCard key={profile.id} profile={profile} />
            ))}
          </div>
        )}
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

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <button
      type="button"
      onClick={onRemove}
      aria-label={`Remove filter ${label}`}
      className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-white px-3 py-1 text-xs font-semibold text-ink transition-colors hover:bg-surface-muted"
    >
      {label}
      <X className="h-3.5 w-3.5 text-muted" />
    </button>
  );
}
