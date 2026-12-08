"use client";

import * as React from "react";
import { Download, MapPinned } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Divider,
  Field,
  Select,
  Switch,
  useToast,
} from "@/components/ui";

type AreaGranularity = "neighbourhood" | "5km" | "25km";
type RetentionPeriod = "6" | "12" | "24";

export default function PrivacyPage() {
  const { toast } = useToast();

  const [profilePublic, setProfilePublic] = React.useState(true);
  const [showOnline, setShowOnline] = React.useState(true);
  const [matchesOnly, setMatchesOnly] = React.useState(true);
  const [discoverable, setDiscoverable] = React.useState(true);

  const [granularity, setGranularity] =
    React.useState<AreaGranularity>("5km");
  const [retention, setRetention] = React.useState<RetentionPeriod>("12");

  const handleSave = () => {
    toast({
      tone: "success",
      title: "Privacy settings saved",
      description: "Your preferences have been updated.",
    });
  };

  return (
    <>
      <TopBar
        title="Privacy"
        subtitle="Control what others can see and do"
      />

      <div className="space-y-6 px-4 py-6 pb-28 sm:px-6">
        {/* Visibility controls */}
        <Card>
          <CardHeader>
            <CardTitle>Privacy controls</CardTitle>
            <CardDescription>
              Choose how you appear and who can reach you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <label
                  htmlFor="privacy-visibility"
                  className="text-sm font-semibold text-ink"
                >
                  Profile visibility
                </label>
                <p className="text-sm text-muted">
                  {profilePublic
                    ? "Your profile is public and visible to everyone."
                    : "Your profile is hidden from discovery."}
                </p>
              </div>
              <Switch
                id="privacy-visibility"
                label="Profile visibility"
                checked={profilePublic}
                onCheckedChange={setProfilePublic}
              />
            </div>

            <Divider />

            <div className="flex items-center justify-between gap-3">
              <div>
                <label
                  htmlFor="privacy-online"
                  className="text-sm font-semibold text-ink"
                >
                  Show online status
                </label>
                <p className="text-sm text-muted">
                  Let matches see when you are active.
                </p>
              </div>
              <Switch
                id="privacy-online"
                label="Show online status"
                checked={showOnline}
                onCheckedChange={setShowOnline}
              />
            </div>

            <Divider />

            <div className="flex items-center justify-between gap-3">
              <div>
                <label
                  htmlFor="privacy-messages"
                  className="text-sm font-semibold text-ink"
                >
                  Allow messages from matches only
                </label>
                <p className="text-sm text-muted">
                  Only people you have matched with can message you.
                </p>
              </div>
              <Switch
                id="privacy-messages"
                label="Allow messages from matches only"
                checked={matchesOnly}
                onCheckedChange={setMatchesOnly}
              />
            </div>

            <Divider />

            <div className="flex items-center justify-between gap-3">
              <div>
                <label
                  htmlFor="privacy-discoverable"
                  className="text-sm font-semibold text-ink"
                >
                  Discoverable in search
                </label>
                <p className="text-sm text-muted">
                  Appear in other people&rsquo;s search and filters.
                </p>
              </div>
              <Switch
                id="privacy-discoverable"
                label="Discoverable in search"
                checked={discoverable}
                onCheckedChange={setDiscoverable}
              />
            </div>
          </CardContent>
        </Card>

        {/* Location */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPinned className="h-4 w-4 text-primary" />
              Your location
            </CardTitle>
            <CardDescription>
              Only an approximate area is ever shown to other people. Your exact
              address and coordinates are never shared.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Field
              label="Approximate area granularity"
              htmlFor="privacy-area"
              hint="Controls how precise your distance label appears."
            >
              <Select
                id="privacy-area"
                value={granularity}
                onChange={(event) =>
                  setGranularity(event.target.value as AreaGranularity)
                }
              >
                <option value="neighbourhood">Neighbourhood</option>
                <option value="5km">Within 5 km</option>
                <option value="25km">Within 25 km</option>
              </Select>
            </Field>
          </CardContent>
        </Card>

        {/* Data & retention */}
        <Card>
          <CardHeader>
            <CardTitle>Data &amp; retention</CardTitle>
            <CardDescription>
              Control your data and how long your messages are kept.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">
                  Download my data
                </p>
                <p className="text-sm text-muted">
                  Request a copy of your profile and activity.
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  toast({
                    tone: "info",
                    title: "Data export requested",
                    description:
                      "This is a development preview — no file is generated.",
                  })
                }
              >
                <Download className="h-4 w-4" />
                Request
              </Button>
            </div>

            <Divider />

            <Field
              label="Message retention"
              htmlFor="privacy-retention"
              hint="Messages are permanently deleted after this period."
            >
              <Select
                id="privacy-retention"
                value={retention}
                onChange={(event) =>
                  setRetention(event.target.value as RetentionPeriod)
                }
              >
                <option value="6">6 months</option>
                <option value="12">12 months</option>
                <option value="24">24 months</option>
              </Select>
            </Field>

            <p className="text-xs text-muted">
              Retention controls apply to your messages and activity. You can
              request deletion of your account and data at any time under your
              right to erasure.
            </p>
          </CardContent>
        </Card>

        <Button className="w-full" onClick={handleSave}>
          Save changes
        </Button>
      </div>
    </>
  );
}
