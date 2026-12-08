"use client";

import * as React from "react";
import { ExternalLink, Info } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import {
  Badge,
  buttonVariants,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  useToast,
} from "@/components/ui";
import { relativeTime } from "@/lib/utils";
import type { PaymentRecord, PaymentStatus } from "@/types";

/** Demo payment row — extends the shared record with the payer email. */
interface AdminPayment extends PaymentRecord {
  userEmail: string;
}

const SUMMARY = [
  { label: "MRR", value: "₹8.4L", note: "+4.1% vs last month" },
  { label: "Active subscriptions", value: "1,204", note: "+62 this week" },
  { label: "Failed payments", value: "18", note: "3 awaiting retry" },
  { label: "Refunds", value: "6", note: "0.4% of volume" },
];

const DEMO_PAYMENTS: AdminPayment[] = [
  {
    id: "pay_R8x2aQ1",
    userEmail: "ava.demo@example.com",
    provider: "razorpay",
    amountLabel: "₹799.00",
    status: "succeeded",
    createdAt: "2026-12-08T07:12:00.000Z",
  },
  {
    id: "pay_M4k9Zp7",
    userEmail: "rohan.demo@example.com",
    provider: "stripe",
    amountLabel: "$9.99",
    status: "succeeded",
    createdAt: "2026-12-07T19:41:00.000Z",
  },
  {
    id: "pay_T1v6Ld3",
    userEmail: "zoya.demo@example.com",
    provider: "razorpay",
    amountLabel: "₹799.00",
    status: "failed",
    createdAt: "2026-12-07T12:05:00.000Z",
  },
  {
    id: "pay_Q7b3Hs9",
    userEmail: "kabir.demo@example.com",
    provider: "stripe",
    amountLabel: "$9.99",
    status: "refunded",
    createdAt: "2026-12-06T16:22:00.000Z",
  },
  {
    id: "pay_W2n8Ke5",
    userEmail: "nisha.demo@example.com",
    provider: "razorpay",
    amountLabel: "₹799.00",
    status: "created",
    createdAt: "2026-12-06T09:58:00.000Z",
  },
  {
    id: "pay_Y5c4Rf2",
    userEmail: "vikram.demo@example.com",
    provider: "stripe",
    amountLabel: "$9.99",
    status: "succeeded",
    createdAt: "2026-12-05T21:10:00.000Z",
  },
];

const PROVIDER_LABEL: Record<AdminPayment["provider"], string> = {
  razorpay: "Razorpay",
  stripe: "Stripe",
};

const PROVIDER_TONE: Record<AdminPayment["provider"], "primary" | "info"> = {
  razorpay: "info",
  stripe: "primary",
};

const STATUS_TONE: Record<
  PaymentStatus,
  "success" | "danger" | "warning" | "info"
> = {
  succeeded: "success",
  failed: "danger",
  refunded: "warning",
  created: "info",
};

const STATUS_LABEL: Record<PaymentStatus, string> = {
  succeeded: "Succeeded",
  failed: "Failed",
  refunded: "Refunded",
  created: "Created",
};

export default function AdminPaymentsPage() {
  const { toast } = useToast();

  function openInProvider(payment: AdminPayment) {
    toast({
      tone: "info",
      title: "Opening in provider",
      description: `${payment.id} would open in the ${PROVIDER_LABEL[payment.provider]} dashboard.`,
    });
  }

  return (
    <>
      <PageHeader
        title="Payments"
        description="Monitor subscriptions and one-off charges. Demo records only — no real transactions are processed."
      />

      <div className="space-y-6">
        {/* Summary */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SUMMARY.map((item) => (
            <Card key={item.label}>
              <CardContent className="p-5">
                <p className="text-sm font-medium text-muted">{item.label}</p>
                <p className="mt-2 text-3xl font-extrabold tracking-tight text-ink">
                  {item.value}
                </p>
                <p className="mt-2 text-xs font-medium text-muted">{item.note}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Payments table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-wide text-muted">
                    <th scope="col" className="pb-3 pr-4">Payment id</th>
                    <th scope="col" className="pb-3 pr-4">User</th>
                    <th scope="col" className="pb-3 pr-4">Provider</th>
                    <th scope="col" className="pb-3 pr-4">Amount</th>
                    <th scope="col" className="pb-3 pr-4">Status</th>
                    <th scope="col" className="pb-3 pr-4">Date</th>
                    <th scope="col" className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {DEMO_PAYMENTS.map((payment) => (
                    <tr key={payment.id}>
                      <td className="py-3 pr-4 font-mono text-xs text-ink-soft">
                        {payment.id}
                      </td>
                      <td className="py-3 pr-4 text-muted">{payment.userEmail}</td>
                      <td className="py-3 pr-4">
                        <Badge tone={PROVIDER_TONE[payment.provider]}>
                          {PROVIDER_LABEL[payment.provider]}
                        </Badge>
                      </td>
                      <td className="py-3 pr-4 font-semibold text-ink">
                        {payment.amountLabel}
                      </td>
                      <td className="py-3 pr-4">
                        <Badge tone={STATUS_TONE[payment.status]}>
                          {STATUS_LABEL[payment.status]}
                        </Badge>
                      </td>
                      <td className="py-3 pr-4 text-muted">
                        {relativeTime(payment.createdAt)}
                      </td>
                      <td className="py-3 text-right">
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            openInProvider(payment);
                          }}
                          className={buttonVariants({ variant: "ghost", size: "sm" })}
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                          Open in provider
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Note */}
        <Card className="border-info/30 bg-info-soft/40">
          <CardContent className="flex gap-3 p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-info" aria-hidden />
            <p className="text-sm text-ink-soft">
              Server-side webhook verification is the only source of truth for
              payment status.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
