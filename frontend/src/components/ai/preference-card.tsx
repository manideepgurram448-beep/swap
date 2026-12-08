"use client";

import * as React from "react";
import {
  Activity,
  CalendarDays,
  Heart,
  Info,
  MapPin,
  Pencil,
  Search,
  Sparkles,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Divider,
  Progress,
} from "@/components/ui";
import { INTERESTS, LIFESTYLE_TAGS, RELATIONSHIP_GOALS } from "@/lib/constants";
import { percent } from "@/lib/utils";
import type { ExtractedPreferences } from "@/types";

/**
 * Editable-looking summary of the preferences the AI Matchmaker extracted from
 * a natural-language request. It is intentionally read-only visual copy: nothing
 * is searched until the user taps "Looks right, search" (see `onConfirm`).
 */
export function PreferenceCard({
  preferences,
  onConfirm,
  onAdjust,
  locked,
}: {
  preferences: ExtractedPreferences;
  onConfirm: () => void;
  onAdjust: () => void;
  locked?: boolean;
}) {
  const {
    ageMin,
    ageMax,
    interests,
    maxDistanceKm,
    relationshipGoals,
    lifestyle,
    notes,
    confidence,
  } = preferences;

  const ageLabel =
    ageMin != null && ageMax != null
      ? `${ageMin} – ${ageMax} years`
      : ageMin != null
        ? `${ageMin}+ years`
        : ageMax != null
          ? `Up to ${ageMax} years`
          : "Any";

  const distanceLabel =
    maxDistanceKm != null ? `Within ${maxDistanceKm} km` : "Any distance";

  // Interests may arrive as either an interest id or a display label.
  const interestLabel = (value: string) =>
    INTERESTS.find((i) => i.id === value)?.label ?? value;

  const goalLabels = relationshipGoals.map(
    (goal) => RELATIONSHIP_GOALS.find((o) => o.value === goal)?.label ?? goal,
  );
  const lifestyleLabels = lifestyle.map(
    (tag) => LIFESTYLE_TAGS.find((o) => o.value === tag)?.label ?? tag,
  );

  const tone =
    confidence >= 0.8 ? "success" : confidence >= 0.5 ? "primary" : "warning";

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>Here&rsquo;s what I understood</CardTitle>
          <CardDescription>
            Review these filters and adjust anything before I search.
          </CardDescription>
        </div>
        {locked && <Badge tone="success">Confirmed</Badge>}
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="divide-y divide-border">
          <PrefRow icon={<CalendarDays className="h-4 w-4" />} label="Age">
            {ageLabel}
          </PrefRow>

          <PrefRow icon={<Sparkles className="h-4 w-4" />} label="Interests">
            {interests.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {interests.map((raw) => (
                  <Badge key={raw} tone="primary">
                    {interestLabel(raw)}
                  </Badge>
                ))}
              </div>
            ) : (
              <span className="text-muted">Any</span>
            )}
          </PrefRow>

          <PrefRow icon={<MapPin className="h-4 w-4" />} label="Distance">
            {distanceLabel}
          </PrefRow>

          <PrefRow icon={<Heart className="h-4 w-4" />} label="Looking for">
            {goalLabels.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {goalLabels.map((label) => (
                  <Badge key={label} tone="neutral">
                    {label}
                  </Badge>
                ))}
              </div>
            ) : (
              <span className="text-muted">Open to anything</span>
            )}
          </PrefRow>

          <PrefRow icon={<Activity className="h-4 w-4" />} label="Lifestyle">
            {lifestyleLabels.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {lifestyleLabels.map((label) => (
                  <Badge key={label} tone="neutral">
                    {label}
                  </Badge>
                ))}
              </div>
            ) : (
              <span className="text-muted">Any</span>
            )}
          </PrefRow>

          {notes && (
            <PrefRow icon={<Info className="h-4 w-4" />} label="Notes">
              <span className="text-ink-soft">{notes}</span>
            </PrefRow>
          )}
        </div>

        <Divider />

        <div>
          <p className="text-xs font-medium text-ink-soft">
            Confidence {percent(confidence)} — review before searching
          </p>
          <Progress value={confidence} tone={tone} className="mt-2" />
        </div>

        <p className="flex items-start gap-1.5 text-xs text-muted">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
          These filters are suggestions. Nothing is searched until you confirm.
        </p>
      </CardContent>

      <CardFooter className="gap-3">
        <Button className="flex-1" onClick={onConfirm} disabled={locked}>
          <Search className="h-4 w-4" />
          Looks right, search
        </Button>
        <Button
          variant="outline"
          className="flex-1 sm:flex-none"
          onClick={onAdjust}
        >
          <Pencil className="h-4 w-4" />
          Adjust
        </Button>
      </CardFooter>
    </Card>
  );
}

function PrefRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
      <span className="mt-0.5 text-muted" aria-hidden>
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
          {label}
        </p>
        <div className="mt-1.5 text-sm text-ink">{children}</div>
      </div>
    </div>
  );
}
