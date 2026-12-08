"use client";

import * as React from "react";
import {
  Check,
  ChevronDown,
  CreditCard,
  Download,
  Lock,
  Wallet,
  X,
} from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { SectionTitle } from "@/components/layout/page-header";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Divider,
  Modal,
  Tab,
  Tabs,
  TabsList,
  useToast,
} from "@/components/ui";
import { SUBSCRIPTION_PLANS } from "@/lib/constants";
import { cn, relativeTime } from "@/lib/utils";
import type { PaymentRecord, PaymentStatus } from "@/types";

type Region = "india" | "intl";

/** Demo billing history — kept local to this pricing page (Phase 1). */
const PAYMENT_RECORDS: PaymentRecord[] = [
  {
    id: "pay_1",
    provider: "razorpay",
    amountLabel: "₹799.00",
    status: "succeeded",
    createdAt: "2026-12-08T06:20:00.000Z",
    invoiceUrl: "https://example.com/invoices/pay_1",
  },
  {
    id: "pay_2",
    provider: "stripe",
    amountLabel: "$9.99",
    status: "succeeded",
    createdAt: "2026-11-08T06:20:00.000Z",
    invoiceUrl: "https://example.com/invoices/pay_2",
  },
  {
    id: "pay_3",
    provider: "razorpay",
    amountLabel: "₹799.00",
    status: "refunded",
    createdAt: "2026-10-08T06:20:00.000Z",
    invoiceUrl: "https://example.com/invoices/pay_3",
  },
  {
    id: "pay_4",
    provider: "stripe",
    amountLabel: "$9.99",
    status: "failed",
    createdAt: "2026-09-08T06:20:00.000Z",
  },
];

const STATUS_TONE: Record<
  PaymentStatus,
  "neutral" | "success" | "warning" | "danger"
> = {
  created: "neutral",
  succeeded: "success",
  failed: "danger",
  refunded: "warning",
};

const STATUS_LABEL: Record<PaymentStatus, string> = {
  created: "Created",
  succeeded: "Succeeded",
  failed: "Failed",
  refunded: "Refunded",
};

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How do I cancel my subscription?",
    answer:
      "You can cancel any time from Settings → Subscription. Your plan stays active until the end of the current billing period, then automatically returns to Free.",
  },
  {
    question: "Do renewals happen automatically?",
    answer:
      "Yes. Premium renews each month until you cancel, and we email you before every renewal so there are no surprises.",
  },
  {
    question: "What are fair-use limits?",
    answer:
      "Premium includes unlimited likes under our fair-use policy. Automated or abusive behaviour that harms other members may be limited.",
  },
  {
    question: "How do payments work?",
    answer:
      "Payments are not enabled in Phase 1. When they go live, Razorpay handles Indian customers and Stripe handles international customers. Every payment and webhook signature is verified on our server — a 'success' response in your browser is never trusted.",
  },
];

const PAYMENT_PROVIDERS: {
  id: "razorpay" | "stripe";
  name: string;
  description: string;
}[] = [
  {
    id: "razorpay",
    name: "Razorpay",
    description: "UPI, cards and netbanking for customers in India.",
  },
  {
    id: "stripe",
    name: "Stripe",
    description: "Cards and wallets for international customers.",
  },
];

function formatPrice(amount: number, region: Region) {
  return region === "india"
    ? new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(amount)
    : new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount);
}

export default function PremiumPage() {
  const { toast } = useToast();
  const [region, setRegion] = React.useState<Region>("india");
  const [paymentOpen, setPaymentOpen] = React.useState(false);
  const [provider, setProvider] = React.useState<
    "razorpay" | "stripe" | null
  >(null);
  const [openFaq, setOpenFaq] = React.useState(-1);

  const handleContinue = () => {
    setPaymentOpen(false);
    setProvider(null);
    toast({
      tone: "warning",
      title: "Payments are not enabled in Phase 1",
      description:
        "This pricing flow is a development preview and nothing is charged.",
    });
  };

  return (
    <>
      <TopBar title="Premium" subtitle="More reach, more insight, more control" />

      <div className="px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
              Choose your plan
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-muted">
              Upgrade any time. Prices are shown as a monthly subscription.
            </p>
          </div>
          <Tabs
            value={region}
            onValueChange={(value) => setRegion(value as Region)}
          >
            <TabsList>
              <Tab value="india">India (₹)</Tab>
              <Tab value="intl">International ($)</Tab>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:items-start">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isPremium = plan.tier === "premium";
            const price =
              region === "india" ? plan.monthlyPriceInr : plan.monthlyPriceUsd;

            return (
              <Card
                key={plan.tier}
                className={cn(
                  "flex h-full flex-col",
                  isPremium && "ring-2 ring-primary",
                )}
              >
                <CardHeader className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle className="text-lg">{plan.name}</CardTitle>
                    <CardDescription className="mt-1">
                      {plan.tagline}
                    </CardDescription>
                  </div>
                  {isPremium && <Badge tone="primary">Most popular</Badge>}
                </CardHeader>

                <CardContent className="flex flex-1 flex-col">
                  <p className="mb-4 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-ink">
                      {price === 0 ? "Free" : formatPrice(price, region)}
                    </span>
                    {price > 0 && (
                      <span className="text-sm font-medium text-muted">/mo</span>
                    )}
                  </p>

                  <ul className="mb-6 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature.label}
                        className={cn(
                          "flex items-start gap-2 text-sm",
                          feature.included ? "text-ink" : "text-faint",
                          feature.highlight && "font-semibold",
                        )}
                      >
                        {feature.included ? (
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                        ) : (
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-faint" />
                        )}
                        <span>{feature.label}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    {isPremium ? (
                      <Button
                        className="w-full"
                        onClick={() => {
                          setProvider(null);
                          setPaymentOpen(true);
                        }}
                      >
                        {plan.ctaLabel}
                      </Button>
                    ) : (
                      <Button variant="outline" className="w-full" disabled>
                        {plan.ctaLabel}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Billing & payments */}
        <section className="mt-8">
          <SectionTitle>Billing &amp; payments</SectionTitle>
          <Card>
            <CardContent className="p-5">
              {PAYMENT_RECORDS.map((record, index) => (
                <React.Fragment key={record.id}>
                  {index > 0 && <Divider className="my-3" />}
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge tone="neutral">
                      {record.provider === "razorpay" ? "Razorpay" : "Stripe"}
                    </Badge>
                    <span className="text-sm font-semibold text-ink">
                      {record.amountLabel}
                    </span>
                    <Badge tone={STATUS_TONE[record.status]}>
                      {STATUS_LABEL[record.status]}
                    </Badge>
                    <span className="text-xs text-faint">
                      {relativeTime(record.createdAt)}
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="ml-auto"
                      disabled={!record.invoiceUrl}
                      onClick={() =>
                        toast({
                          tone: "info",
                          title: "Invoice download is not available in Phase 1",
                          description:
                            "Invoices will be served by the backend once billing is live.",
                        })
                      }
                    >
                      <Download className="h-4 w-4" />
                      Download invoice
                    </Button>
                  </div>
                </React.Fragment>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* FAQ */}
        <section className="mt-8">
          <SectionTitle>Frequently asked questions</SectionTitle>
          <Card>
            <CardContent className="p-0">
              {FAQS.map((faq, index) => {
                const open = index === openFaq;
                return (
                  <div
                    key={faq.question}
                    className={cn(index > 0 && "border-t border-border")}
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? -1 : index)}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-semibold text-ink">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-muted transition-transform duration-200",
                          open && "rotate-180",
                        )}
                      />
                    </button>
                    {open && (
                      <p className="px-5 pb-4 text-sm text-muted">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </section>

        {/* Security note */}
        <Card className="mt-8 bg-info-soft/50">
          <CardContent className="flex items-start gap-3 p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-info-soft text-info">
              <Lock className="h-5 w-5" />
            </span>
            <p className="text-sm text-ink-soft">
              We verify every payment and webhook signature on the server. Your
              browser&rsquo;s &ldquo;success&rdquo; response is never trusted.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Payment method modal */}
      <Modal
        open={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        title="Choose a payment method"
        description="Payments are not enabled in Phase 1."
        footer={
          <>
            <Button variant="ghost" onClick={() => setPaymentOpen(false)}>
              Cancel
            </Button>
            <Button disabled={!provider} onClick={handleContinue}>
              Continue
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          {PAYMENT_PROVIDERS.map((option) => {
            const selected = provider === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setProvider(option.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition-colors",
                  selected
                    ? "border-primary bg-secondary"
                    : "border-border-strong bg-white hover:bg-surface-muted",
                )}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-muted text-ink-soft">
                  {option.id === "razorpay" ? (
                    <Wallet className="h-5 w-5" />
                  ) : (
                    <CreditCard className="h-5 w-5" />
                  )}
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-ink">
                    {option.name}
                  </span>
                  <span className="block text-xs text-muted">
                    {option.description}
                  </span>
                </span>
                {selected && <Check className="h-4 w-4 text-primary" />}
              </button>
            );
          })}

          <p className="pt-1 text-xs text-muted">
            Every payment and webhook signature is verified on the server. Your
            browser&rsquo;s &ldquo;success&rdquo; response is never trusted.
          </p>
        </div>
      </Modal>
    </>
  );
}
