"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  Flag,
  Info,
  Minus,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import {
  Avatar,
  Badge,
  buttonVariants,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import {
  DEMO_ADMIN_METRICS,
  DEMO_ADMIN_USERS,
  DEMO_REPORTS,
} from "@/lib/mock-data";
import { relativeTime } from "@/lib/utils";
import type { VerificationStatus } from "@/types";

const VERIFICATION_TONE: Record<
  VerificationStatus,
  "success" | "warning" | "neutral" | "danger"
> = {
  verified: "success",
  pending: "warning",
  unverified: "neutral",
  rejected: "danger",
};

const VERIFICATION_LABEL: Record<VerificationStatus, string> = {
  verified: "Verified",
  pending: "Pending",
  unverified: "Unverified",
  rejected: "Rejected",
};

const MATCH_ACTIVITY = [
  { day: "Mon", value: 38 },
  { day: "Tue", value: 52 },
  { day: "Wed", value: 47 },
  { day: "Thu", value: 61 },
  { day: "Fri", value: 88 },
  { day: "Sat", value: 96 },
  { day: "Sun", value: 74 },
  { day: "Mon", value: 43 },
  { day: "Tue", value: 58 },
  { day: "Wed", value: 49 },
  { day: "Thu", value: 66 },
  { day: "Fri", value: 81 },
];

const MAX_MATCH = Math.max(...MATCH_ACTIVITY.map((d) => d.value));

function TrendDelta({ trend, label }: { trend: "up" | "down" | "flat"; label: string }) {
  const Icon: LucideIcon =
    trend === "up" ? ArrowUp : trend === "down" ? ArrowDown : Minus;
  const tone =
    trend === "up" ? "text-success" : trend === "down" ? "text-danger" : "text-muted";
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold ${tone}`}>
      <Icon className="h-4 w-4" aria-hidden />
      {label}
    </span>
  );
}

export default function AdminDashboardPage() {
  const recentSignups = DEMO_ADMIN_USERS.slice(0, 4);
  const openReports = DEMO_REPORTS.filter((r) => r.status === "open").length;

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="A development snapshot of platform health. All figures are demo data and do not reflect production."
      />

      <div className="space-y-6">
        {/* Metrics */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEMO_ADMIN_METRICS.map((metric) => (
            <Card key={metric.label}>
              <CardContent className="p-5">
                <p className="text-sm font-medium text-muted">{metric.label}</p>
                <p className="mt-2 text-3xl font-extrabold tracking-tight text-ink">
                  {metric.value}
                </p>
                <div className="mt-2">
                  <TrendDelta trend={metric.trend} label={metric.deltaLabel} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Activity overview */}
            <Card>
              <CardHeader>
                <CardTitle>Activity overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex h-[180px] items-end gap-1.5" role="img" aria-label="Matches per day, demo data">
                  {MATCH_ACTIVITY.map((entry, index) => (
                    <div
                      key={`${entry.day}-${index}`}
                      title={`${entry.day}: ${entry.value} matches`}
                      className="flex-1 rounded-t-md bg-primary/70 transition-colors hover:bg-primary"
                      style={{
                        height: `${Math.round((entry.value / MAX_MATCH) * 100)}%`,
                      }}
                    />
                  ))}
                </div>
                <div className="mt-2 flex gap-1.5">
                  {MATCH_ACTIVITY.map((entry, index) => (
                    <span
                      key={`${entry.day}-label-${index}`}
                      className="flex-1 text-center text-[10px] font-medium text-faint"
                    >
                      {entry.day.charAt(0)}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted">Matches per day (demo)</p>
              </CardContent>
            </Card>

            {/* Recent signups */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-3">
                <CardTitle>Recent signups</CardTitle>
                <Link
                  href="/admin/users"
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  All users
                </Link>
              </CardHeader>
              <CardContent>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted">
                      <th scope="col" className="pb-2 pr-3">User</th>
                      <th scope="col" className="hidden pb-2 pr-3 sm:table-cell">Email</th>
                      <th scope="col" className="pb-2 pr-3">Verification</th>
                      <th scope="col" className="pb-2">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {recentSignups.map((user) => (
                      <tr key={user.id}>
                        <td className="py-3 pr-3">
                          <div className="flex items-center gap-2.5">
                            <Avatar name={user.firstName} size="sm" />
                            <span className="font-semibold text-ink">
                              {user.firstName}
                            </span>
                          </div>
                        </td>
                        <td className="hidden py-3 pr-3 text-muted sm:table-cell">
                          {user.email}
                        </td>
                        <td className="py-3 pr-3">
                          <Badge tone={VERIFICATION_TONE[user.verification]}>
                            {VERIFICATION_LABEL[user.verification]}
                          </Badge>
                        </td>
                        <td className="py-3 text-muted">
                          {relativeTime(user.joinedAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Safety queue */}
            <Card>
              <CardHeader>
                <CardTitle>Safety queue</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-extrabold tracking-tight text-ink">
                    {openReports}
                  </span>
                  <Badge tone="warning">
                    <Flag className="h-3.5 w-3.5" aria-hidden />
                    Open reports
                  </Badge>
                </div>
                <p className="text-sm text-muted">
                  Reports waiting for an administrator to start a review.
                </p>
                <Link
                  href="/admin/reports"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  Go to reports
                </Link>
              </CardContent>
            </Card>

            {/* RBAC notice */}
            <Card className="border-info/30 bg-info-soft/40">
              <CardContent className="flex gap-3 p-5">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-info" aria-hidden />
                <p className="text-sm text-ink-soft">
                  Admin routes are protected by role-based access control. Only
                  authorised administrators can access this area.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
