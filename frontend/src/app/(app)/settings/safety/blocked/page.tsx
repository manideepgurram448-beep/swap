"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Shield, UserMinus } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import {
  Avatar,
  Button,
  buttonVariants,
  Card,
  CardContent,
  EmptyState,
  useToast,
} from "@/components/ui";
import { DEMO_PROFILES } from "@/lib/mock-data";
import { relativeTime } from "@/lib/utils";
import type { BlockedUser } from "@/types";

const INITIAL_BLOCKED: BlockedUser[] = [
  {
    id: "b1",
    userId: "u_unknown_1",
    firstName: "Karan",
    photoUrl: DEMO_PROFILES[3].photos[0].url,
    blockedAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "b2",
    userId: "u_unknown_2",
    firstName: "Priya",
    photoUrl: DEMO_PROFILES[2].photos[0].url,
    blockedAt: "2026-11-20T15:30:00.000Z",
  },
];

export default function BlockedAccountsPage() {
  const { toast } = useToast();
  const [blocked, setBlocked] = React.useState<BlockedUser[]>(INITIAL_BLOCKED);

  const handleUnblock = (user: BlockedUser) => {
    setBlocked((prev) => prev.filter((item) => item.id !== user.id));
    toast({
      tone: "success",
      title: `${user.firstName} unblocked`,
      description: "You can now see each other in Discover again.",
    });
  };

  return (
    <>
      <TopBar
        title="Blocked accounts"
        subtitle="People who cannot contact you"
        right={
          <Link
            href="/settings/safety"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        }
      />

      <div className="px-4 py-6 sm:px-6">
        <p className="mb-5 max-w-2xl text-sm text-muted">
          Blocked users can&rsquo;t see your profile, message you or match with
          you.
        </p>

        {blocked.length === 0 ? (
          <EmptyState
            icon={<Shield className="h-6 w-6" />}
            title="No blocked accounts"
            description="Anyone you block will appear here. You can unblock them at any time."
          />
        ) : (
          <Card>
            <CardContent className="p-5">
              <ul className="space-y-3">
                {blocked.map((user) => (
                  <li key={user.id} className="flex items-center gap-3">
                    <Avatar
                      name={user.firstName}
                      src={user.photoUrl}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink">
                        {user.firstName}
                      </p>
                      <p className="text-xs text-muted">
                        Blocked {relativeTime(user.blockedAt)}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleUnblock(user)}
                    >
                      <UserMinus className="h-4 w-4" />
                      Unblock
                    </Button>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
}
