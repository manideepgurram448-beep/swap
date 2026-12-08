"use client";

import * as React from "react";
import { Check, ChevronDown, Copy, Heart, MapPin, Quote } from "lucide-react";
import { Badge, Button, Card, CardContent, CardFooter } from "@/components/ui";
import { PhotoCarousel } from "@/components/profile/photo-carousel";
import { VerificationBadge } from "@/components/profile/profile-card";
import { cn, percent } from "@/lib/utils";
import type { AIRecommendation } from "@/types";

/**
 * A single AI-recommended match. Every field shown here comes from a real
 * database record (mirrored by `lib/mock-data` in Phase 1) — the assistant
 * never invents profiles. The score is produced by a transparent backend
 * ranking algorithm and is deliberately framed as a guide, not a guarantee.
 */
export function RecommendationCard({
  recommendation,
  onView,
  onLike,
}: {
  recommendation: AIRecommendation;
  onView: () => void;
  onLike: () => void;
}) {
  const { profile, score, breakdown, reason, conversationStarters } =
    recommendation;
  const [open, setOpen] = React.useState(false);
  const [copied, setCopied] = React.useState<string | null>(null);

  const copy = async (text: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else if (typeof document !== "undefined") {
        // Older / insecure contexts: graceful fallback via a hidden textarea.
        const el = document.createElement("textarea");
        el.value = text;
        el.setAttribute("readonly", "");
        el.style.position = "fixed";
        el.style.top = "-1000px";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(text);
      window.setTimeout(
        () => setCopied((current) => (current === text ? null : current)),
        1800,
      );
    } catch {
      // Clipboard permission denied — fail quietly rather than blocking the UI.
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4 sm:p-5">
        <div className="flex gap-4">
          <div className="relative aspect-square w-28 shrink-0 self-start overflow-hidden rounded-2xl sm:w-32">
            <PhotoCarousel
              photos={profile.photos}
              name={profile.firstName}
              showDots={false}
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-base font-extrabold text-ink">
                {profile.firstName}
                <span className="ml-1.5 font-semibold text-ink-soft">
                  {profile.age}
                </span>
              </h3>
              <VerificationBadge status={profile.verification} />
            </div>

            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-muted">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {profile.distanceLabel}
            </p>

            <div className="mt-3">
              <p className="text-2xl font-extrabold leading-none text-primary">
                {percent(score)} match
              </p>
              <Badge tone="neutral" className="mt-2">
                Our score, not a guarantee
              </Badge>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-soft">{reason}</p>

        <div className="mt-3">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex w-full items-center justify-between gap-2 rounded-xl bg-surface-muted px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-border"
          >
            Why you match
            <ChevronDown
              className={cn(
                "h-4 w-4 text-muted transition-transform",
                open && "rotate-180",
              )}
              aria-hidden
            />
          </button>

          {open && (
            <div className="mt-3 space-y-3 animate-[fade-in_0.2s_ease]">
              {breakdown.sharedInterests.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                    Shared interests
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {breakdown.sharedInterests.map((interest) => (
                      <Badge key={interest} tone="primary">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              <BreakdownRow label="Goals" value={breakdown.goalAlignment} />
              <BreakdownRow label="Lifestyle" value={breakdown.lifestyleAlignment} />
              <BreakdownRow label="Age" value={breakdown.ageNote} />
              <BreakdownRow label="Distance" value={breakdown.distanceNote} />
            </div>
          )}
        </div>

        {conversationStarters.length > 0 && (
          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
              Conversation starters
            </p>
            <ul className="mt-2 space-y-2">
              {conversationStarters.slice(0, 2).map((starter) => (
                <li
                  key={starter}
                  className="flex items-start gap-2 rounded-xl border border-border bg-surface-muted/60 p-2.5"
                >
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <p className="flex-1 text-sm text-ink-soft">{starter}</p>
                  <button
                    type="button"
                    onClick={() => copy(starter)}
                    aria-label="Copy conversation starter"
                    className="text-faint transition-colors hover:text-ink"
                  >
                    {copied === starter ? (
                      <Check className="h-4 w-4 text-success" aria-hidden />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex-1 text-xs text-muted">
          Likes are always sent by you — never automatically.
        </p>
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 sm:flex-none" onClick={onView}>
            View profile
          </Button>
          <Button className="flex-1 sm:flex-none" onClick={onLike}>
            <Heart className="h-4 w-4" />
            Like
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

function BreakdownRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
      <span className="w-24 shrink-0 text-[11px] font-semibold uppercase tracking-wide text-muted">
        {label}
      </span>
      <span className="text-sm text-ink-soft">{value}</span>
    </div>
  );
}
