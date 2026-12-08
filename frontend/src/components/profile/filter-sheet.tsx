"use client";

import * as React from "react";
import { Button, Modal, SelectableChip } from "@/components/ui";
import { DualRangeSlider, RangeSlider } from "@/components/ui";
import { INTERESTS, RELATIONSHIP_GOALS } from "@/lib/constants";
import type { DiscoverFilters } from "@/services/api";

const DEFAULTS: DiscoverFilters = {
  ageMin: 22,
  ageMax: 38,
  maxDistanceKm: 25,
  interests: [],
  relationshipGoals: [],
};

export function FilterSheet({
  open,
  onClose,
  initial,
  onApply,
}: {
  open: boolean;
  onClose: () => void;
  initial?: Partial<DiscoverFilters>;
  onApply: (filters: DiscoverFilters) => void;
}) {
  const [draft, setDraft] = React.useState<DiscoverFilters>({
    ...DEFAULTS,
    ...initial,
  });

  React.useEffect(() => {
    if (open) setDraft({ ...DEFAULTS, ...initial });
  }, [open, initial]);

  const toggle = (key: "interests" | "relationshipGoals", value: string) => {
    setDraft((d) => {
      const list = d[key];
      return {
        ...d,
        [key]: list.includes(value)
          ? list.filter((v) => v !== value)
          : [...list, value],
      };
    });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="sheet"
      title="Search filters"
      description="Only eligible profiles are shown. Your exact location is never shared."
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={() => setDraft(DEFAULTS)}>
            Reset
          </Button>
          <Button
            size="sm"
            onClick={() => {
              onApply(draft);
              onClose();
            }}
          >
            Show results
          </Button>
        </>
      }
    >
      <div className="space-y-7">
        <section>
          <h4 className="mb-3 text-sm font-bold text-ink">Age range</h4>
          <DualRangeSlider
            min={18}
            max={60}
            valueMin={draft.ageMin}
            valueMax={draft.ageMax}
            onChange={({ min, max }) =>
              setDraft((d) => ({ ...d, ageMin: min, ageMax: max }))
            }
            formatValue={(lo, hi) => `${lo} – ${hi} years`}
          />
        </section>

        <section>
          <h4 className="mb-3 text-sm font-bold text-ink">Distance</h4>
          <RangeSlider
            min={1}
            max={100}
            value={draft.maxDistanceKm}
            onChange={(v) => setDraft((d) => ({ ...d, maxDistanceKm: v }))}
            formatValue={(v) => `Within ${v} km`}
          />
        </section>

        <section>
          <h4 className="mb-3 text-sm font-bold text-ink">Interests</h4>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((i) => (
              <SelectableChip
                key={i.id}
                label={i.label}
                emoji={i.emoji}
                selected={draft.interests.includes(i.id)}
                onClick={() => toggle("interests", i.id)}
              />
            ))}
          </div>
        </section>

        <section>
          <h4 className="mb-3 text-sm font-bold text-ink">Looking for</h4>
          <div className="flex flex-wrap gap-2">
            {RELATIONSHIP_GOALS.map((g) => (
              <SelectableChip
                key={g.value}
                label={g.label}
                selected={draft.relationshipGoals.includes(g.value)}
                onClick={() => toggle("relationshipGoals", g.value)}
              />
            ))}
          </div>
        </section>
      </div>
    </Modal>
  );
}

export const DEFAULT_FILTERS = DEFAULTS;
