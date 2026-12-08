"use client";

import * as React from "react";
import Link from "next/link";
import {
  Check,
  LifeBuoy,
  Lock,
  Shield,
  ShieldAlert,
  UserMinus,
} from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { SectionTitle } from "@/components/layout/page-header";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardSkeleton,
  EmptyState,
  Modal,
  Textarea,
  useToast,
} from "@/components/ui";
import { REPORT_REASONS } from "@/lib/constants";
import { DEMO_PROFILES } from "@/lib/mock-data";
import { api } from "@/services/api";
import { cn, relativeTime } from "@/lib/utils";
import type { BlockedUser, Report, ReportReason } from "@/types";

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

const REPORT_STATUS_TONE: Record<
  Report["status"],
  "warning" | "info" | "success" | "neutral"
> = {
  open: "warning",
  reviewing: "info",
  resolved: "success",
  dismissed: "neutral",
};

const REPORT_STATUS_LABEL: Record<Report["status"], string> = {
  open: "Open",
  reviewing: "Reviewing",
  resolved: "Resolved",
  dismissed: "Dismissed",
};

const SAFETY_TIPS = [
  "Meet in a public place for the first few dates.",
  "Tell a friend where you are going and who you are meeting.",
  "Never share financial details or send money.",
  "Video chat before meeting in person.",
  "Use in-app reporting if anything feels wrong.",
];

const NEVER_EXPOSED = [
  "Passwords",
  "Authentication tokens",
  "API keys",
  "Private phone numbers",
  "Exact locations",
  "Private messages",
];

export default function SafetyPage() {
  const { toast } = useToast();

  const [blocked, setBlocked] = React.useState<BlockedUser[]>(INITIAL_BLOCKED);
  const [reports, setReports] = React.useState<Report[] | null>(null);

  const [reportOpen, setReportOpen] = React.useState(false);
  const [reason, setReason] = React.useState<ReportReason | null>(null);
  const [details, setDetails] = React.useState("");

  React.useEffect(() => {
    let active = true;
    api.getReports().then((result) => {
      if (active) setReports(result);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleUnblock = (user: BlockedUser) => {
    setBlocked((prev) => prev.filter((item) => item.id !== user.id));
    toast({
      tone: "success",
      title: `${user.firstName} unblocked`,
      description: "You can now see each other in Discover again.",
    });
  };

  const closeReport = () => {
    setReportOpen(false);
    setReason(null);
    setDetails("");
  };

  const handleSubmitReport = () => {
    closeReport();
    toast({
      tone: "success",
      title: "Report submitted",
      description: "Our safety team will review it shortly.",
    });
  };

  return (
    <>
      <TopBar title="Safety centre" subtitle="Stay in control on SWAP" />

      <div className="space-y-6 px-4 py-6 sm:px-6">
        {/* Blocked accounts */}
        <section>
          <SectionTitle
            action={
              <Link
                href="/settings/safety/blocked"
                className="text-xs font-semibold text-primary"
              >
                Manage
              </Link>
            }
          >
            Blocked accounts
          </SectionTitle>
          <Card>
            <CardContent className="p-5">
              {blocked.length === 0 ? (
                <EmptyState
                  icon={<Shield className="h-6 w-6" />}
                  title="No blocked accounts"
                  description="Anyone you block will appear here."
                />
              ) : (
                <ul className="space-y-3">
                  {blocked.map((user) => (
                    <li
                      key={user.id}
                      className="flex items-center gap-3"
                    >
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
              )}
            </CardContent>
          </Card>
        </section>

        {/* Your reports */}
        <section>
          <SectionTitle>Your reports</SectionTitle>
          <Card>
            <CardContent className="p-5">
              {reports === null ? (
                <div className="space-y-3">
                  <CardSkeleton />
                  <CardSkeleton />
                </div>
              ) : reports.length === 0 ? (
                <EmptyState
                  icon={<LifeBuoy className="h-6 w-6" />}
                  title="No reports submitted"
                  description="Reports you submit will be tracked here."
                />
              ) : (
                <ul className="space-y-4">
                  {reports.map((report) => {
                    const reasonLabel =
                      REPORT_REASONS.find((item) => item.value === report.reason)
                        ?.label ?? report.reason;
                    return (
                      <li key={report.id} className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge tone={REPORT_STATUS_TONE[report.status]}>
                            {REPORT_STATUS_LABEL[report.status]}
                          </Badge>
                          <span className="text-sm font-semibold text-ink">
                            {reasonLabel}
                          </span>
                          <span className="ml-auto text-xs text-faint">
                            {relativeTime(report.createdAt)}
                          </span>
                        </div>
                        {report.details && (
                          <p className="text-sm text-muted">{report.details}</p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Report a concern */}
        <Card>
          <CardHeader className="flex items-start justify-between gap-3">
            <div>
              <CardTitle>Report a concern</CardTitle>
              <CardDescription>
                Tell us about a profile, message or behaviour that worries you.
              </CardDescription>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger-soft text-danger">
              <ShieldAlert className="h-5 w-5" />
            </span>
          </CardHeader>
          <CardContent>
            <Button variant="outline" onClick={() => setReportOpen(true)}>
              <LifeBuoy className="h-4 w-4" />
              Report a concern
            </Button>
          </CardContent>
        </Card>

        {/* Safety tips */}
        <Card>
          <CardHeader>
            <CardTitle>Safety tips</CardTitle>
            <CardDescription>
              A few habits that keep dating safe.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {SAFETY_TIPS.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-sm text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* What we never expose */}
        <Card className="bg-info-soft/50">
          <CardContent className="flex items-start gap-3 p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-info-soft text-info">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">
                What SWAP will never expose
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                {NEVER_EXPOSED.map((item) => (
                  <li key={item} className="text-xs text-ink-soft">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report a concern modal */}
      <Modal
        open={reportOpen}
        onClose={closeReport}
        title="Report a concern"
        description="Choose a reason and add any details that help."
        footer={
          <>
            <Button variant="ghost" onClick={closeReport}>
              Cancel
            </Button>
            <Button disabled={!reason} onClick={handleSubmitReport}>
              Submit report
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          {REPORT_REASONS.map((option) => {
            const selected = reason === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={selected}
                onClick={() => setReason(option.value)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors",
                  selected
                    ? "border-primary bg-secondary"
                    : "border-border-strong bg-white hover:bg-surface-muted",
                )}
              >
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-ink">
                    {option.label}
                  </span>
                  <span className="block text-xs text-muted">
                    {option.description}
                  </span>
                </span>
                {selected && <Check className="mt-0.5 h-4 w-4 text-primary" />}
              </button>
            );
          })}

          <label
            htmlFor="report-details"
            className="mt-1 block text-sm font-semibold text-ink"
          >
            Additional details
          </label>
          <Textarea
            id="report-details"
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            placeholder="Describe what happened (optional)…"
          />
        </div>
      </Modal>
    </>
  );
}
