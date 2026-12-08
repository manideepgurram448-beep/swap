"use client";

import * as React from "react";
import Link from "next/link";
import { Heart, RotateCcw, Star, X } from "lucide-react";
import { Button, EmptyState } from "@/components/ui";
import { ProfileCard } from "./profile-card";
import { useSwipe } from "@/hooks/use-swipe";
import type { PublicProfile } from "@/types";
import { cn } from "@/lib/utils";

type Decision = "like" | "pass";

/**
 * Tinder-style discover deck.
 * - Touch: pointer drag (works with mouse too).
 * - Desktop: keyboard ← pass, → like, Z undo, Enter open profile.
 * - Screen-reader / keyboard users get explicit action buttons.
 */
export function SwipeDeck({
  profiles,
  onDecision,
  onUndo,
  onLikeBlocked,
  canUndo = false,
  canLike = true,
  onExhausted,
}: {
  profiles: PublicProfile[];
  onDecision: (profile: PublicProfile, decision: Decision) => void;
  onUndo?: (profile: PublicProfile) => void;
  /** Called when a like is refused (e.g. daily limit) — the card is kept. */
  onLikeBlocked?: () => void;
  canUndo?: boolean;
  /** When false, likes are refused and the current card stays in the deck. */
  canLike?: boolean;
  onExhausted?: React.ReactNode;
}) {
  const [index, setIndex] = React.useState(0);
  const [leaving, setLeaving] = React.useState<Decision | null>(null);
  const [history, setHistory] = React.useState<{ profile: PublicProfile; decision: Decision }[]>([]);
  const busy = React.useRef(false);

  const current = profiles[index];
  const next = profiles[index + 1];

  const advance = React.useCallback(() => {
    setIndex((i) => i + 1);
    setLeaving(null);
    busy.current = false;
  }, []);

  const decide = React.useCallback(
    (decision: Decision) => {
      if (busy.current || !current) return;
      // Refuse the like without consuming the card when it isn't allowed.
      if (decision === "like" && !canLike) {
        onLikeBlocked?.();
        return;
      }
      busy.current = true;
      setLeaving(decision);
      const profile = current;
      window.setTimeout(() => {
        onDecision(profile, decision);
        setHistory((h) => [...h, { profile, decision }]);
        advance();
      }, 240);
    },
    [advance, canLike, current, onDecision, onLikeBlocked],
  );

  const undo = React.useCallback(() => {
    if (busy.current || history.length === 0) return;
    const last = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setIndex((i) => Math.max(0, i - 1));
    onUndo?.(last.profile);
  }, [history, onUndo]);

  const { state, bind } = useSwipe({
    onSwipe: (dir) => decide(dir === "right" ? "like" : "pass"),
    enabled: Boolean(current) && !leaving,
  });

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") decide("like");
      else if (e.key === "ArrowLeft") decide("pass");
      else if (e.key.toLowerCase() === "z" && canUndo) undo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canUndo, decide, undo]);

  if (!current) {
    return <>{onExhausted ?? <DeckEmpty />}</>;
  }

  const dragX = state.x;
  const leavingX = leaving === "like" ? 520 : leaving === "pass" ? -520 : 0;
  const translateX = leaving ? leavingX : dragX;
  const rotate = leaving ? (leaving === "like" ? 18 : -18) : state.rotation;
  const likeOpacity = Math.min(Math.max(dragX / 100, 0), 1);
  const passOpacity = Math.min(Math.max(-dragX / 100, 0), 1);

  return (
    <div className="flex w-full flex-col items-center">
      <div className="relative aspect-4/5 w-full max-w-md">
        {/* Next card peeking behind */}
        {next && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 scale-[0.96] translate-y-3 opacity-70"
          >
            <ProfileCard profile={next} />
          </div>
        )}

        {/* Top card */}
        <div
          {...bind}
          style={{
            transform: `translate(${translateX}px, ${state.dragging ? state.y : 0}px) rotate(${rotate}deg)`,
            transition: state.dragging ? "none" : "transform 240ms cubic-bezier(0.22,1,0.36,1)",
            touchAction: "none",
          }}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
          <ProfileCard profile={current} priority />

          {/* Like / pass stamps */}
          <div
            style={{ opacity: likeOpacity }}
            className="pointer-events-none absolute left-5 top-6 -rotate-12 rounded-xl border-4 border-success px-3 py-1 text-2xl font-extrabold text-success"
          >
            LIKE
          </div>
          <div
            style={{ opacity: passOpacity }}
            className="pointer-events-none absolute right-5 top-6 rotate-12 rounded-xl border-4 border-danger px-3 py-1 text-2xl font-extrabold text-danger"
          >
            PASS
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={undo}
          disabled={!canUndo || history.length === 0}
          aria-label="Undo last decision"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-white text-warning shadow-[var(--shadow-card)] transition-transform hover:scale-105 disabled:opacity-40"
        >
          <RotateCcw className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => decide("pass")}
          aria-label={`Pass on ${current.firstName}`}
          className="flex h-16 w-16 items-center justify-center rounded-full border border-border-strong bg-white text-danger shadow-[var(--shadow-raised)] transition-transform hover:scale-105"
        >
          <X className="h-7 w-7" />
        </button>
        <Link
          href={`/profile/${current.id}`}
          aria-label={`View ${current.firstName}'s full profile`}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-white text-info shadow-[var(--shadow-card)] transition-transform hover:scale-105"
        >
          <Star className="h-5 w-5" />
        </Link>
        <button
          type="button"
          onClick={() => decide("like")}
          aria-label={`Like ${current.firstName}`}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-[var(--shadow-brand)] transition-transform hover:scale-105"
        >
          <Heart className="h-7 w-7 fill-current" />
        </button>
      </div>

      <p className="mt-4 hidden text-xs text-muted lg:block">
        Use <kbd className="rounded border border-border px-1">←</kbd>{" "}
        <kbd className="rounded border border-border px-1">→</kbd> to swipe,{" "}
        <kbd className="rounded border border-border px-1">Z</kbd> to undo
      </p>
    </div>
  );
}

export function DeckEmpty() {
  return (
    <div className="mx-auto w-full max-w-md">
      <EmptyState
        icon={<Heart className="h-6 w-6" />}
        title="You're all caught up"
        description="No more profiles to show right now. Widen your filters or check back soon — new people join SWAP every day."
        action={
          <Button variant="outline" size="sm">
            Adjust filters
          </Button>
        }
      />
    </div>
  );
}

export function DeckSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "aspect-4/5 w-full max-w-md animate-[pulse-soft_1.6s_ease-in-out_infinite] rounded-2xl bg-surface-muted",
        className,
      )}
    />
  );
}
