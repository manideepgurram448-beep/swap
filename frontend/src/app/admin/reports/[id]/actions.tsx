"use client";

import * as React from "react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Field,
  Select,
  Textarea,
  useToast,
} from "@/components/ui";
import type { Report } from "@/types";

type ReportStatus = Report["status"];

const STATUS_OPTIONS: { value: ReportStatus; label: string }[] = [
  { value: "open", label: "Open" },
  { value: "reviewing", label: "Reviewing" },
  { value: "resolved", label: "Resolved" },
  { value: "dismissed", label: "Dismissed" },
];

export function ReportActions({
  reportId,
  defaultStatus,
}: {
  reportId: string;
  defaultStatus: ReportStatus;
}) {
  const { toast } = useToast();
  const [status, setStatus] = React.useState<ReportStatus>(defaultStatus);
  const [notes, setNotes] = React.useState("");

  function save() {
    toast({
      tone: "success",
      title: "Moderation saved",
      description: `Report ${reportId} set to ${status}.`,
    });
  }

  function escalate() {
    toast({
      tone: "warning",
      title: "Escalated to trust & safety",
      description: `Report ${reportId} flagged for the trust & safety lead.`,
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Moderation actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Field label="New status" htmlFor="moderation-status">
          <Select
            id="moderation-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as ReportStatus)}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field
          label="Notes"
          htmlFor="moderation-notes"
          hint="Visible to administrators only."
        >
          <Textarea
            id="moderation-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add context for this decision…"
          />
        </Field>

        <div className="flex flex-col gap-2">
          <Button onClick={save}>Save</Button>
          <Button variant="outline" onClick={escalate}>
            Escalate
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
