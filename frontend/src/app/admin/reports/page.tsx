"use client";

import * as React from "react";
import { Inbox, Info } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardSkeleton,
  Counter,
  EmptyState,
  Tab,
  Tabs,
  TabsList,
  useToast,
} from "@/components/ui";
import { REPORT_REASONS } from "@/lib/constants";
import { DEMO_REPORTS } from "@/lib/mock-data";
import { relativeTime } from "@/lib/utils";
import { api } from "@/services/api";
import type { Report, ReportReason } from "@/types";

type ReportStatus = Report["status"];
type StatusFilter = "all" | ReportStatus;

const STATUS_TABS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "open", label: "Open" },
  { value: "reviewing", label: "Reviewing" },
  { value: "resolved", label: "Resolved" },
  { value: "dismissed", label: "Dismissed" },
];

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

export default function AdminReportsPage() {
  const { toast } = useToast();
  const [reports, setReports] = React.useState<Report[] | null>(null);
  const [filter, setFilter] = React.useState<StatusFilter>("all");

  React.useEffect(() => {
    let active = true;
    api
      .getReports()
      .then((data) => {
        if (active) setReports(data);
      })
      .catch(() => {
        if (active) setReports(DEMO_REPORTS);
      });
    return () => {
      active = false;
    };
  }, []);

  const all = reports ?? [];
  const filtered =
    filter === "all" ? all : all.filter((r) => r.status === filter);

  const countFor = (value: StatusFilter) =>
    value === "all" ? all.length : all.filter((r) => r.status === value).length;

  function updateStatus(report: Report, status: ReportStatus) {
    setReports((prev) =>
      (prev ?? []).map((r) => (r.id === report.id ? { ...r, status } : r)),
    );
    toast({
      tone: status === "resolved" ? "success" : "info",
      title: `Report ${report.id} marked ${STATUS_LABEL[status].toLowerCase()}`,
      description: `Status updated to ${STATUS_LABEL[status]}.`,
    });
  }

  return (
    <>
      <PageHeader
        title="Reports"
        description="Review user-submitted safety reports and record your moderation decisions. Demo data for development only."
      />

      <Tabs value={filter} onValueChange={(v) => setFilter(v as StatusFilter)}>
        <div className="mb-5 overflow-x-auto">
          <TabsList>
            {STATUS_TABS.map((tab) => (
              <Tab key={tab.value} value={tab.value}>
                <span className="inline-flex items-center gap-2">
                  {tab.label}
                  <Counter tone="neutral">{countFor(tab.value)}</Counter>
                </span>
              </Tab>
            ))}
          </TabsList>
        </div>
      </Tabs>

      {reports === null ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Inbox className="h-6 w-6" />}
          title="Nothing here"
          description={
            filter === "all"
              ? "There are no reports in the demo data."
              : `No reports with the "${STATUS_LABEL[filter as ReportStatus]}" status.`
          }
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((report) => (
            <Card key={report.id}>
              <CardContent className="p-5">
                <div className="flex gap-4">
                  <Avatar name="Reporter" size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-ink">
                        {reasonLabel(report.reason)}
                      </h3>
                      <Badge tone="neutral" className="font-mono">
                        {report.reason}
                      </Badge>
                      <Badge tone={STATUS_TONE[report.status]}>
                        {STATUS_LABEL[report.status]}
                      </Badge>
                    </div>

                    <p className="mt-2 text-sm text-ink-soft">
                      {report.details ?? "No additional details were provided."}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                      <span>Report {report.id}</span>
                      <span>Submitted {relativeTime(report.createdAt)}</span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateStatus(report, "reviewing")}
                      >
                        Start review
                      </Button>
                      <Button size="sm" onClick={() => updateStatus(report, "resolved")}>
                        Resolve
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateStatus(report, "dismissed")}
                      >
                        Dismiss
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card className="mt-6 border-info/30 bg-info-soft/40">
        <CardContent className="flex gap-3 p-5">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-info" aria-hidden />
          <p className="text-sm text-ink-soft">
            A resolved report is not a legal determination — escalate serious
            cases to the trust &amp; safety lead.
          </p>
        </CardContent>
      </Card>
    </>
  );
}
