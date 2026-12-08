"use client";

import * as React from "react";
import {
  Heart,
  MapPin,
  MoreHorizontal,
  ShieldAlert,
  UserX,
  X,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Field,
  Modal,
  Textarea,
  useToast,
} from "@/components/ui";
import { PhotoCarousel } from "@/components/profile/photo-carousel";
import { VerificationBadge } from "@/components/profile/profile-card";
import { LIFESTYLE_TAGS, RELATIONSHIP_GOALS, REPORT_REASONS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { PublicProfile, ReportReason } from "@/types";

export function ProfileView({ profile }: { profile: PublicProfile }) {
  const { toast } = useToast();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [reportOpen, setReportOpen] = React.useState(false);
  const [blockOpen, setBlockOpen] = React.useState(false);
  const [reason, setReason] = React.useState<ReportReason | null>(null);
  const [details, setDetails] = React.useState("");

  const goalLabel =
    RELATIONSHIP_GOALS.find((goal) => goal.value === profile.relationshipGoal)?.label ??
    profile.relationshipGoal;

  const handleLike = () => {
    toast({
      tone: "success",
      title: `You liked ${profile.firstName}`,
      description: "If they like you back, it's a match.",
    });
  };

  const handlePass = () => {
    toast({
      tone: "info",
      title: `Passed on ${profile.firstName}`,
      description: "We won't show them to you again.",
    });
  };

  const openReport = () => {
    setMenuOpen(false);
    setReportOpen(true);
  };

  const openBlock = () => {
    setMenuOpen(false);
    setBlockOpen(true);
  };

  const submitReport = () => {
    if (!reason) return;
    toast({
      tone: "success",
      title: "Report submitted — our safety team will review it",
      description: "Thank you for helping keep SWAP safe.",
    });
    setReportOpen(false);
    setReason(null);
    setDetails("");
  };

  const confirmBlock = () => {
    toast({
      tone: "success",
      title: `${profile.firstName} blocked`,
      description: "You won't see them again, and they can't contact you.",
    });
    setBlockOpen(false);
  };

  return (
    <div className="space-y-8 px-4 py-6 sm:px-6">
      <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
        {/* Photos */}
        <div className="mx-auto w-full max-w-md">
          <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-border bg-secondary shadow-[var(--shadow-raised)]">
            <PhotoCarousel
              photos={profile.photos}
              name={profile.firstName}
              priority
            />
          </div>
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-extrabold text-ink">
                {profile.firstName},{" "}
                <span className="font-semibold text-ink-soft">{profile.age}</span>
              </h1>
              <VerificationBadge status={profile.verification} />
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink-soft">
                <MapPin className="h-4 w-4 text-muted" />
                {profile.distanceLabel}
              </span>
              {profile.isOnline ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-success">
                  <span className="h-2 w-2 rounded-full bg-success" aria-hidden />
                  Online now
                </span>
              ) : (
                <span className="text-muted">{profile.lastActiveLabel}</span>
              )}
            </div>
          </div>

          {profile.bio && (
            <section>
              <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">
                About
              </h2>
              <p className="text-sm leading-relaxed text-ink-soft">{profile.bio}</p>
            </section>
          )}

          {profile.interests.length > 0 && (
            <section>
              <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">
                Interests
              </h2>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest.id}
                    className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold text-primary"
                  >
                    <span aria-hidden>{interest.emoji}</span>
                    {interest.label}
                  </span>
                ))}
              </div>
            </section>
          )}

          {profile.lifestyle.length > 0 && (
            <section>
              <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">
                Lifestyle
              </h2>
              <div className="flex flex-wrap gap-2">
                {profile.lifestyle.map((tag) => {
                  const meta = LIFESTYLE_TAGS.find((item) => item.value === tag);
                  return (
                    <Badge key={tag} tone="neutral">
                      <span aria-hidden>{meta?.emoji}</span>
                      {meta?.label ?? tag}
                    </Badge>
                  );
                })}
              </div>
            </section>
          )}

          <section>
            <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">
              Looking for
            </h2>
            <Badge tone="primary">{goalLabel}</Badge>
          </section>
        </div>
      </div>

      {/* Sticky action bar */}
      <div className="sticky bottom-20 z-10 mx-auto max-w-md lg:bottom-6">
        <Card className="flex items-center justify-center gap-3 p-3 shadow-[var(--shadow-raised)]">
          <Button
            variant="outline"
            onClick={handlePass}
            className="flex-1 border-danger/30 text-danger hover:bg-danger-soft hover:text-danger"
          >
            <X className="h-4 w-4" />
            Pass
          </Button>
          <Button onClick={handleLike} className="flex-1">
            <Heart className="h-4 w-4" />
            Like
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="More options"
            onClick={() => setMenuOpen(true)}
          >
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </Card>
      </div>

      {/* More options menu */}
      <Modal
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        title="More options"
        variant="sheet"
      >
        <div className="space-y-2">
          <button
            type="button"
            onClick={openReport}
            className="flex w-full items-center gap-3 rounded-xl border border-border px-4 py-3 text-left text-sm font-semibold text-ink transition-colors hover:bg-surface-muted"
          >
            <ShieldAlert className="h-5 w-5 text-warning" />
            Report user
          </button>
          <button
            type="button"
            onClick={openBlock}
            className="flex w-full items-center gap-3 rounded-xl border border-border px-4 py-3 text-left text-sm font-semibold text-danger transition-colors hover:bg-danger-soft"
          >
            <UserX className="h-5 w-5" />
            Block user
          </button>
        </div>
      </Modal>

      {/* Report modal */}
      <Modal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        title={`Report ${profile.firstName}`}
        description="Your report is confidential. Our safety team will review it."
        variant="sheet"
        footer={
          <>
            <Button variant="ghost" onClick={() => setReportOpen(false)}>
              Cancel
            </Button>
            <Button onClick={submitReport} disabled={!reason}>
              Submit
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="space-y-2">
            {REPORT_REASONS.map((option) => {
              const selected = reason === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setReason(option.value)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors",
                    selected
                      ? "border-primary bg-secondary"
                      : "border-border hover:bg-surface-muted",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2",
                      selected ? "border-primary" : "border-border-strong",
                    )}
                  >
                    {selected && (
                      <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">
                      {option.label}
                    </span>
                    <span className="block text-xs text-muted">
                      {option.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <Field label="Additional details (optional)" htmlFor="report-details">
            <Textarea
              id="report-details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Add anything that helps us understand what happened…"
            />
          </Field>
        </div>
      </Modal>

      {/* Block confirmation */}
      <Modal
        open={blockOpen}
        onClose={() => setBlockOpen(false)}
        title={`Block ${profile.firstName}?`}
        description="They won't be able to see your profile or message you, and you won't see them again."
        footer={
          <>
            <Button variant="ghost" onClick={() => setBlockOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmBlock}>
              Block
            </Button>
          </>
        }
      >
        <p className="text-sm text-muted">
          You can manage blocked users from your privacy settings at any time.
        </p>
      </Modal>
    </div>
  );
}
