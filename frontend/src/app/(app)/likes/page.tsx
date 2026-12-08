"use client";

import * as React from "react";
import Link from "next/link";
import { Crown, Heart } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import {
  buttonVariants,
  Card,
  EmptyState,
  Skeleton,
  Tab,
  TabPanel,
  Tabs,
  TabsList,
} from "@/components/ui";
import { ProfileGridCard } from "@/components/profile/profile-card";
import { api } from "@/services/api";
import type { PublicProfile } from "@/types";

/** Phase 1 has no subscription state yet, so demo users are treated as free. */
const IS_PREMIUM = false;
const FREE_VISIBLE_LIKES = 2;

export default function LikesPage() {
  const [likes, setLikes] = React.useState<PublicProfile[] | null>(null);

  React.useEffect(() => {
    let active = true;
    api.getLikedYou().then((result) => {
      if (active) setLikes(result);
    });
    return () => {
      active = false;
    };
  }, []);

  const loading = likes === null;
  const items = likes ?? [];
  const count = items.length;
  const locked = !IS_PREMIUM && count > FREE_VISIBLE_LIKES;

  return (
    <>
      <TopBar
        title="Likes"
        subtitle={loading ? "Loading…" : `${count} people like you`}
      />

      <div className="px-4 py-6 sm:px-6">
        <Tabs defaultValue="likes">
          <TabsList>
            <Tab value="likes">Likes you</Tab>
            <Tab value="sent">Your likes</Tab>
          </TabsList>

          <TabPanel value="likes" className="mt-4">
            {loading ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <Skeleton key={index} className="aspect-3/4 rounded-2xl" />
                ))}
              </div>
            ) : count === 0 ? (
              <EmptyState
                icon={<Heart className="h-6 w-6" />}
                title="No likes yet"
                description="When someone likes your profile, they'll show up here."
              />
            ) : (
              <div className="relative">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {items.map((profile, index) => (
                    <ProfileGridCard
                      key={profile.id}
                      profile={profile}
                      className={
                        locked && index >= FREE_VISIBLE_LIKES
                          ? "pointer-events-none select-none blur-sm"
                          : undefined
                      }
                    />
                  ))}
                </div>

                {locked && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
                    <Card className="pointer-events-auto w-full max-w-xs p-6 text-center shadow-[var(--shadow-raised)]">
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
                        <Crown className="h-6 w-6" />
                      </div>
                      <p className="text-base font-bold text-ink">
                        See everyone who liked you
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        Upgrade to Premium to reveal all {count} people.
                      </p>
                      <Link
                        href="/premium"
                        className={buttonVariants({ className: "mt-4 w-full" })}
                      >
                        Go Premium
                      </Link>
                    </Card>
                  </div>
                )}
              </div>
            )}
          </TabPanel>

          <TabPanel value="sent" className="mt-4">
            <EmptyState
              icon={<Heart className="h-6 w-6" />}
              title="You haven't sent any likes yet"
              description="Like someone in Discover and they'll appear here."
              action={
                <Link
                  href="/discover"
                  className={buttonVariants({ variant: "secondary" })}
                >
                  Start discovering
                </Link>
              }
            />
          </TabPanel>
        </Tabs>
      </div>
    </>
  );
}
