"use client";

import * as React from "react";
import Link from "next/link";
import { BadgeCheck, ChevronRight } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Divider,
  Field,
  Input,
  Modal,
  PageLoader,
  Switch,
  useToast,
} from "@/components/ui";
import { api } from "@/services/api";
import { ageFromDob } from "@/lib/utils";
import type { CurrentUserProfile } from "@/types";

const DELETE_CONFIRMATION = "DELETE";

export default function SettingsPage() {
  const { toast } = useToast();
  const [profile, setProfile] = React.useState<CurrentUserProfile | null>(null);

  const [notifyLikes, setNotifyLikes] = React.useState(true);
  const [notifyMatches, setNotifyMatches] = React.useState(true);
  const [notifyMessages, setNotifyMessages] = React.useState(true);

  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [confirmText, setConfirmText] = React.useState("");

  React.useEffect(() => {
    let active = true;
    api.getMyProfile().then((result) => {
      if (active) setProfile(result);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleNotificationToggle =
    (label: string, setter: (value: boolean) => void) => (value: boolean) => {
      setter(value);
      toast({
        tone: "success",
        title: "Preference updated",
        description: `${label} notifications ${value ? "enabled" : "disabled"}.`,
      });
    };

  const closeDelete = () => {
    setDeleteOpen(false);
    setConfirmText("");
  };

  const handleConfirmDelete = () => {
    closeDelete();
    toast({
      tone: "warning",
      title: "Account deletion is disabled in Phase 1",
      description:
        "In production this would permanently remove your account and data.",
    });
  };

  if (!profile) {
    return (
      <>
        <TopBar title="Settings" />
        <PageLoader label="Loading your settings…" />
      </>
    );
  }

  const dobLabel = new Date(profile.dateOfBirth).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <TopBar title="Settings" subtitle="Manage your account and preferences" />

      <div className="space-y-6 px-4 py-6 sm:px-6">
        {/* Account */}
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Field label="Email" htmlFor="settings-email">
              <Input id="settings-email" value={profile.email} readOnly />
            </Field>

            <Divider />

            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">Phone number</p>
                <p className="text-sm text-muted">
                  {profile.phoneMasked ?? "Not added"}
                </p>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() =>
                  toast({
                    tone: "info",
                    title: "Phone changes require verification",
                    description:
                      "This is a development preview — no changes are saved.",
                  })
                }
              >
                Change
              </Button>
            </div>

            <Divider />

            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">
                  Date of birth
                </p>
                <p className="text-sm text-muted">
                  {dobLabel} · Age {ageFromDob(profile.dateOfBirth)}
                </p>
              </div>
              <Badge tone="verified">
                <BadgeCheck className="h-3.5 w-3.5" />
                Verified adult
              </Badge>
            </div>

            <Divider />

            <Link
              href="/profile"
              className="flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-semibold text-ink">
                  Photo &amp; age verification
                </p>
                <p className="text-sm text-muted">
                  {profile.verification === "verified"
                    ? "Your profile is verified."
                    : "Verification is pending."}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-faint" />
            </Link>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <label
                  htmlFor="notify-likes"
                  className="text-sm font-semibold text-ink"
                >
                  New likes
                </label>
                <p className="text-sm text-muted">
                  When someone likes your profile.
                </p>
              </div>
              <Switch
                id="notify-likes"
                label="New likes"
                checked={notifyLikes}
                onCheckedChange={handleNotificationToggle(
                  "New likes",
                  setNotifyLikes,
                )}
              />
            </div>

            <Divider />

            <div className="flex items-center justify-between gap-3">
              <div>
                <label
                  htmlFor="notify-matches"
                  className="text-sm font-semibold text-ink"
                >
                  New matches
                </label>
                <p className="text-sm text-muted">
                  When a like becomes a match.
                </p>
              </div>
              <Switch
                id="notify-matches"
                label="New matches"
                checked={notifyMatches}
                onCheckedChange={handleNotificationToggle(
                  "New matches",
                  setNotifyMatches,
                )}
              />
            </div>

            <Divider />

            <div className="flex items-center justify-between gap-3">
              <div>
                <label
                  htmlFor="notify-messages"
                  className="text-sm font-semibold text-ink"
                >
                  New messages
                </label>
                <p className="text-sm text-muted">
                  When a match sends you a message.
                </p>
              </div>
              <Switch
                id="notify-messages"
                label="New messages"
                checked={notifyMessages}
                onCheckedChange={handleNotificationToggle(
                  "New messages",
                  setNotifyMessages,
                )}
              />
            </div>
          </CardContent>
        </Card>

        {/* Discovery & privacy */}
        <Card>
          <CardHeader>
            <CardTitle>Discovery &amp; privacy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link
              href="/settings/privacy"
              className="flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-semibold text-ink">
                  Privacy controls
                </p>
                <p className="text-sm text-muted">
                  Visibility, online status and who can message you.
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-faint" />
            </Link>

            <Divider />

            <Link
              href="/settings/safety"
              className="flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-semibold text-ink">Safety centre</p>
                <p className="text-sm text-muted">
                  Blocked accounts, reports and safety tips.
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-faint" />
            </Link>
          </CardContent>
        </Card>

        {/* Subscription */}
        <Card>
          <CardHeader>
            <CardTitle>Subscription</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">Current plan</p>
                <p className="text-sm text-muted">Free</p>
              </div>
              <Link href="/premium">
                <Button size="sm">Upgrade</Button>
              </Link>
            </div>

            <Divider />

            <Link
              href="/premium"
              className="flex items-center justify-between gap-3"
            >
              <p className="text-sm font-semibold text-ink">Manage billing</p>
              <ChevronRight className="h-4 w-4 shrink-0 text-faint" />
            </Link>
          </CardContent>
        </Card>

        {/* Danger zone */}
        <Card className="border-danger/30">
          <CardHeader>
            <CardTitle className="text-danger">Danger zone</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                variant="outline"
                className="sm:flex-1"
                onClick={() =>
                  toast({
                    tone: "info",
                    title: "Signed out (demo)",
                    description: "No session exists in Phase 1.",
                  })
                }
              >
                Log out
              </Button>
              <Button
                variant="danger"
                className="sm:flex-1"
                onClick={() => setDeleteOpen(true)}
              >
                Delete account
              </Button>
            </div>
            <p className="text-xs text-muted">
              Deleting your account also deletes your profile, photos and
              messages.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Delete account modal */}
      <Modal
        open={deleteOpen}
        onClose={closeDelete}
        title="Delete account"
        description="This action cannot be undone."
        footer={
          <>
            <Button variant="ghost" onClick={closeDelete}>
              Cancel
            </Button>
            <Button
              variant="danger"
              disabled={confirmText !== DELETE_CONFIRMATION}
              onClick={handleConfirmDelete}
            >
              Delete account
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <p className="text-sm text-ink-soft">
            Deleting your account also deletes your profile, photos and
            messages.
          </p>
          <Field
            label={`Type "${DELETE_CONFIRMATION}" to confirm`}
            htmlFor="delete-confirm"
            hint="This is a development preview and deletes nothing."
          >
            <Input
              id="delete-confirm"
              value={confirmText}
              onChange={(event) => setConfirmText(event.target.value)}
              placeholder={DELETE_CONFIRMATION}
              autoComplete="off"
            />
          </Field>
        </div>
      </Modal>
    </>
  );
}
