import Link from "next/link";
import { ArrowLeft, Flag, UserRound } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import {
  Badge,
  buttonVariants,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
} from "@/components/ui";
import { REPORT_REASONS } from "@/lib/constants";
import { DEMO_REPORTS } from "@/lib/mock-data";
import { relativeTime } from "@/lib/utils";
import type { Report, ReportReason } from "@/types";
import { ReportActions } from "./actions";

type ReportStatus = Report["status"];

const STATUS_TONE: Record<
  ReportStatus,
  "success" | "warning" | "info" | "neutral"
> = {
  open: "warning",
  reviewing: "info",
  resolved: "success",
  dismissed: "neutral",
};

const STATUS_LABEL: Record<ReportStatus, string> = {
  open: "Open",
  reviewing: "Reviewing",
  resolved: "Resolved",
  dismissed: "Dismissed",
};

function reasonLabel(reason: ReportReason) {
  return REPORT_REASONS.find((r) => r.value === reason)?.label ?? reason;
}

export default async function AdminReportDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const report = DEMO_REPORTS.find((r) => r.id === id);

  if (!report) {
    return (
      <EmptyState
        icon={<Flag className="h-6 w-6" />}
        title="Report not found"
        description="We couldn't find a report with that reference. It may have been removed from the demo data."
        action={
          <Link
            href="/admin/reports"
            className={buttonVariants({ variant: "outline" })}
          >
            Back to reports
          </Link>
        }
      />
    );
  }

  return (
    <>
      <Link
        href="/admin/reports"
        className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to reports
      </Link>

      <PageHeader
        title={reasonLabel(report.reason)}
        description={`Report ${report.id} · demo record for development only.`}
        action={
          <Badge tone={STATUS_TONE[report.status]}>
            {STATUS_LABEL[report.status]}
          </Badge>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Report summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <dl className="grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-faint">
                    Reason
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-ink">
                      {reasonLabel(report.reason)}
                    </span>
                    <Badge tone="neutral" className="font-mono">
                      {report.reason}
                    </Badge>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-faint">
                    Status
                  </dt>
                  <dd className="mt-1">
                    <Badge tone={STATUS_TONE[report.status]}>
                      {STATUS_LABEL[report.status]}
                    </Badge>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-faint">
                    Submitted
                  </dt>
                  <dd className="mt-1 text-sm text-ink-soft">
                    {relativeTime(report.createdAt)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-faint">
                    Reference
                  </dt>
                  <dd className="mt-1 font-mono text-sm text-ink-soft">
                    {report.id}
                  </dd>
                </div>
              </dl>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-faint">
                  Details
                </dt>
                <dd className="mt-1 rounded-xl bg-surface-muted p-4 text-sm text-ink-soft">
                  {report.details ?? "No additional details were provided."}
                </dd>
              </div>
            </CardContent>
          </Card>

          {/* Reported user placeholder */}
          <Card>
            <CardHeader>
              <CardTitle>Reported account</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted text-muted">
                  <UserRound className="h-7 w-7" aria-hidden />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">
                    Identity withheld
                  </p>
                  <p className="truncate font-mono text-xs text-muted">
                    {report.reportedUserId}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Profile photos and personal details are hidden in this demo
                    view.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Moderation actions */}
        <div>
          <ReportActions reportId={report.id} defaultStatus={report.status} />
        </div>
      </div>
    </>
  );
}
