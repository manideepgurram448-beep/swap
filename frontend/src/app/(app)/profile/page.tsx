"use client";

import * as React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  Crown,
  MapPin,
  Settings,
  Shield,
} from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import {
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Divider,
  PageLoader,
  Progress,
} from "@/components/ui";
import { PhotoCarousel } from "@/components/profile/photo-carousel";
import { VerificationBadge } from "@/components/profile/profile-card";
import { api } from "@/services/api";
import { GENDERS, LIFESTYLE_TAGS, RELATIONSHIP_GOALS } from "@/lib/constants";
import type { CurrentUserProfile } from "@/types";

export default function ProfilePage() {
  const [profile, setProfile] = React.useState<CurrentUserProfile | null>(null);

  React.useEffect(() => {
    let active = true;
    api.getMyProfile().then((result) => {
      if (active) setProfile(result);
    });
    return () => {
      active = false;
    };
  }, []);

  const strengthHints = [
    { label: "Add 2 more photos", done: (profile?.photos.length ?? 0) >= 4 },
    {
      label: "Verify your profile",
      done: profile?.verification === "verified",
    },
    {
      label: "Write a longer bio (80+ characters)",
      done: (profile?.bio.length ?? 0) >= 80,
    },
  ];

  return (
    <>
      <TopBar title="Profile" subtitle="This is how others see you" />

      {profile === null ? (
        <PageLoader label="Loading your profile…" />
      ) : (
        <div className="space-y-6 px-4 py-6 sm:px-6">
          {/* Hero */}
          <Card className="relative overflow-hidden border-0 p-0">
            <div className="relative h-72 w-full sm:h-80">
              <PhotoCarousel
                photos={profile.photos}
                name={profile.firstName}
                overlay
                priority
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-2xl font-extrabold text-white">
                      {profile.firstName},{" "}
                      <span className="font-semibold text-white/85">
                        {profile.age}
                      </span>
                    </h2>
                    <VerificationBadge status={profile.verification} />
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white/85">
                    <MapPin className="h-3.5 w-3.5" />
                    {profile.city}
                  </p>
                </div>
                <Link
                  href="/profile/edit"
                  className={buttonVariants({ variant: "secondary", size: "sm" })}
                >
                  Edit profile
                </Link>
              </div>
            </div>
          </Card>

          {/* Profile strength */}
          <Card>
            <CardHeader>
              <CardTitle>Profile strength</CardTitle>
              <CardDescription>
                Profiles with more detail get discovered more often.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-ink">80% complete</span>
                <span className="text-muted">
                  {strengthHints.filter((hint) => hint.done).length} of{" "}
                  {strengthHints.length} steps done
                </span>
              </div>
              <Progress value={0.8} />
              <ul className="space-y-2.5">
                {strengthHints.map((hint) => (
                  <li
                    key={hint.label}
                    className="flex items-center gap-2.5 text-sm"
                  >
                    {hint.done ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                    ) : (
                      <Circle className="h-5 w-5 shrink-0 text-faint" />
                    )}
                    <span
                      className={hint.done ? "text-muted line-through" : "text-ink"}
                    >
                      {hint.label}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* About me */}
          <Card>
            <CardHeader>
              <CardTitle>About me</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-ink-soft">{profile.bio}</p>
            </CardContent>
          </Card>

          {/* Interests */}
          <Card>
            <CardHeader>
              <CardTitle>Interests</CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>

          {/* Lifestyle */}
          <Card>
            <CardHeader>
              <CardTitle>Lifestyle</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.lifestyle.map((tag) => {
                  const meta = LIFESTYLE_TAGS.find((item) => item.value === tag);
                  return (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-white px-3 py-1.5 text-sm font-semibold text-ink-soft"
                    >
                      <span aria-hidden>{meta?.emoji}</span>
                      {meta?.label ?? tag}
                    </span>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Looking for */}
          <Card>
            <CardHeader>
              <CardTitle>Looking for</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-muted">Relationship goal</span>
                <span className="text-right font-semibold text-ink">
                  {RELATIONSHIP_GOALS.find(
                    (goal) => goal.value === profile.relationshipGoal,
                  )?.label ?? profile.relationshipGoal}
                </span>
              </div>
              <Divider />
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-muted">Preferred age</span>
                <span className="font-semibold text-ink">
                  {profile.preferredAgeMin}–{profile.preferredAgeMax} years
                </span>
              </div>
              <Divider />
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-muted">Max distance</span>
                <span className="font-semibold text-ink">
                  Within {profile.maxDistanceKm} km
                </span>
              </div>
              <Divider />
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-muted">Interested in</span>
                <span className="text-right font-semibold text-ink">
                  {profile.preferredMatchGenders
                    .map(
                      (gender) =>
                        GENDERS.find((option) => option.value === gender)?.label ??
                        gender,
                    )
                    .join(", ")}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Premium upsell */}
          <Card className="overflow-hidden border-primary/20 bg-secondary">
            <CardContent className="flex items-center gap-4 pt-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                <Crown className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-ink">See who liked you</p>
                <p className="text-sm text-muted">
                  Upgrade to Premium to reveal everyone who liked your profile.
                </p>
              </div>
              <Link
                href="/premium"
                className={buttonVariants({ className: "shrink-0" })}
              >
                Upgrade
              </Link>
            </CardContent>
          </Card>

          {/* Sticky action row */}
          <div className="sticky bottom-20 z-10 lg:bottom-6">
            <Card className="shadow-[var(--shadow-raised)]">
              <CardContent className="flex items-center gap-2 pt-5">
                <Link
                  href="/settings"
                  className={buttonVariants({ variant: "ghost", size: "sm" })}
                >
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>
                <Link
                  href="/settings/privacy"
                  className={buttonVariants({ variant: "ghost", size: "sm" })}
                >
                  <Shield className="h-4 w-4" />
                  Privacy
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </>
  );
}
