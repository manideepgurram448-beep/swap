"use client";

import * as React from "react";
import { Search, UserCog, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  EmptyState,
  Input,
  Modal,
  Select,
  useToast,
} from "@/components/ui";
import { DEMO_ADMIN_USERS } from "@/lib/mock-data";
import { relativeTime } from "@/lib/utils";
import type { AdminUserRow, Gender, VerificationStatus } from "@/types";

const GENDER_LABEL: Record<Gender, string> = {
  woman: "Woman",
  man: "Man",
  non_binary: "Non-binary",
  other: "Self-described",
};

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

const STATUS_TONE: Record<AdminUserRow["status"], "success" | "warning" | "neutral"> = {
  active: "success",
  suspended: "warning",
  deleted: "neutral",
};

const STATUS_LABEL: Record<AdminUserRow["status"], string> = {
  active: "Active",
  suspended: "Suspended",
  deleted: "Deleted",
};

type VerificationFilter = "all" | VerificationStatus;

export default function AdminUsersPage() {
  const { toast } = useToast();
  const [users, setUsers] = React.useState<AdminUserRow[]>(DEMO_ADMIN_USERS);
  const [query, setQuery] = React.useState("");
  const [verification, setVerification] = React.useState<VerificationFilter>("all");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const selected = users.find((u) => u.id === selectedId) ?? null;

  const normalised = query.trim().toLowerCase();
  const filtered = users.filter((user) => {
    const matchesQuery =
      normalised.length === 0 ||
      user.firstName.toLowerCase().includes(normalised) ||
      user.email.toLowerCase().includes(normalised);
    const matchesVerification =
      verification === "all" || user.verification === verification;
    return matchesQuery && matchesVerification;
  });

  function toggleSuspend(user: AdminUserRow) {
    const nextStatus = user.status === "suspended" ? "active" : "suspended";
    setUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, status: nextStatus } : u)),
    );
    toast({
      tone: nextStatus === "suspended" ? "warning" : "success",
      title:
        nextStatus === "suspended"
          ? `${user.firstName} suspended`
          : `${user.firstName} reinstated`,
      description:
        nextStatus === "suspended"
          ? "This user can no longer message or appear in discovery."
          : "The account has been restored to active.",
    });
  }

  function setVerificationStatus(user: AdminUserRow, status: VerificationStatus) {
    setUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, verification: status } : u)),
    );
    setSelectedId(null);
    toast({
      tone: status === "verified" ? "success" : "warning",
      title:
        status === "verified"
          ? "Verification approved"
          : "Verification rejected",
      description: `${user.firstName}'s profile review has been updated.`,
    });
  }

  function clearFilters() {
    setQuery("");
    setVerification("all");
  }

  return (
    <>
      <PageHeader
        title="Users"
        description="Search accounts, review verification and moderate access. Demo data — changes are local to this session."
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:max-w-xs sm:flex-1">
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or email"
            aria-label="Search users by name or email"
            leadingIcon={<Search className="h-4 w-4" />}
          />
        </div>
        <div className="sm:w-48">
          <Select
            value={verification}
            onChange={(e) => setVerification(e.target.value as VerificationFilter)}
            aria-label="Filter by verification status"
          >
            <option value="all">All verifications</option>
            <option value="verified">Verified</option>
            <option value="pending">Pending</option>
            <option value="unverified">Unverified</option>
            <option value="rejected">Rejected</option>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Users className="h-6 w-6" />}
          title="No users found"
          description="No accounts match your current search and filter. Try adjusting them."
          action={
            <Button variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          }
        />
      ) : (
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-wide text-muted">
                <th scope="col" className="px-5 py-3">User</th>
                <th scope="col" className="px-4 py-3">Gender</th>
                <th scope="col" className="px-4 py-3">Age</th>
                <th scope="col" className="px-4 py-3">Verification</th>
                <th scope="col" className="px-4 py-3">Status</th>
                <th scope="col" className="px-4 py-3">Reports</th>
                <th scope="col" className="px-4 py-3">Joined</th>
                <th scope="col" className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((user) => (
                <tr key={user.id}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.firstName} size="sm" />
                      <div className="min-w-0">
                        <p className="font-semibold text-ink">{user.firstName}</p>
                        <p className="truncate text-xs text-muted">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted">{GENDER_LABEL[user.gender]}</td>
                  <td className="px-4 py-3 text-muted">{user.age}</td>
                  <td className="px-4 py-3">
                    <Badge tone={VERIFICATION_TONE[user.verification]}>
                      {VERIFICATION_LABEL[user.verification]}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone={STATUS_TONE[user.status]}>
                      {STATUS_LABEL[user.status]}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    {user.reportCount > 0 ? (
                      <Badge tone="danger">{user.reportCount}</Badge>
                    ) : (
                      <span className="text-muted">0</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {relativeTime(user.joinedAt)}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant={user.status === "suspended" ? "outline" : "danger"}
                        size="sm"
                        disabled={user.status === "deleted"}
                        onClick={() => toggleSuspend(user)}
                      >
                        {user.status === "suspended" ? "Reinstate" : "Suspend"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedId(user.id)}
                      >
                        View
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      <Modal
        open={selected !== null}
        onClose={() => setSelectedId(null)}
        title={selected ? `Review ${selected.firstName}` : "Review profile"}
        description="Verification review — demo profile, no real identity is shown."
        footer={
          selected && (
            <>
              <Button
                variant="outline"
                onClick={() => setVerificationStatus(selected, "rejected")}
              >
                Reject
              </Button>
              <Button onClick={() => setVerificationStatus(selected, "verified")}>
                Approve
              </Button>
            </>
          )
        }
      >
        {selected && (
          <div className="space-y-4">
            <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-border-strong bg-surface-muted">
              <div className="flex flex-col items-center gap-2 text-muted">
                <UserCog className="h-7 w-7" aria-hidden />
                <span className="text-xs font-medium">Photo under review</span>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-faint">
                  Name
                </dt>
                <dd className="mt-0.5 font-semibold text-ink">{selected.firstName}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-faint">
                  Email
                </dt>
                <dd className="mt-0.5 truncate text-ink-soft">{selected.email}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-faint">
                  Gender
                </dt>
                <dd className="mt-0.5 text-ink-soft">
                  {GENDER_LABEL[selected.gender]}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-faint">
                  Age
                </dt>
                <dd className="mt-0.5 text-ink-soft">{selected.age}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-faint">
                  Joined
                </dt>
                <dd className="mt-0.5 text-ink-soft">
                  {relativeTime(selected.joinedAt)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-faint">
                  Current verification
                </dt>
                <dd className="mt-1">
                  <Badge tone={VERIFICATION_TONE[selected.verification]}>
                    {VERIFICATION_LABEL[selected.verification]}
                  </Badge>
                </dd>
              </div>
            </dl>
          </div>
        )}
      </Modal>
    </>
  );
}
