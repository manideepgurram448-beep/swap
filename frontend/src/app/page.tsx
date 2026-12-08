import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Heart,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button, buttonVariants, Card } from "@/components/ui";
import { Logo } from "@/components/common/logo";
import { cn } from "@/lib/utils";

const HERO_IMAGE =
  "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=" +
  encodeURIComponent(
    "warm lifestyle photo of two happy young adults laughing together on a city rooftop at golden hour, natural candid moment, soft warm tones, premium dating app hero image",
  ) +
  "&image_size=portrait_4_3";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI Matchmaker",
    body: "Describe who you're looking for in plain language. SWAP translates it into real filters and explains every recommendation.",
  },
  {
    icon: Heart,
    title: "Mutual matches only",
    body: "A match happens only when you both say yes. No surprises, no one-sided conversations, no guesswork.",
  },
  {
    icon: MessageCircle,
    title: "Real-time chat",
    body: "Talk to your matches instantly with typing indicators, read receipts and a full message history.",
  },
  {
    icon: ShieldCheck,
    title: "Safety by default",
    body: "Photo verification, blocking, reporting and coarse location only — your exact address is never shared.",
  },
  {
    icon: BadgeCheck,
    title: "Verified adults, 18+",
    body: "Age assurance plus a verification badge so you know who you're talking to is real and grown up.",
  },
  {
    icon: Lock,
    title: "Privacy you control",
    body: "Decide what's visible, who can message you, and delete your account and data whenever you want.",
  },
];

const STEPS = [
  {
    title: "Create your profile",
    body: "Add photos and tell us what matters to you. Age assurance keeps SWAP adult-only.",
  },
  {
    title: "Tell the AI what you want",
    body: "\"Someone 26–32 who loves music, travel and fitness, near me.\" Review the filters, confirm, done.",
  },
  {
    title: "Swipe, match, talk",
    body: "Discover real people, match on mutual interest, and start a conversation in real time.",
  },
];

export default function LandingPage() {
  return (
    <div id="main" className="min-h-dvh bg-white">
      {/* ---------------------------- Header ---------------------------- */}
      <header className="glass-nav sticky top-0 z-30 border-b border-border">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-7 md:flex">
            <a href="#features" className="text-sm font-semibold text-ink-soft hover:text-ink">
              Features
            </a>
            <a href="#how" className="text-sm font-semibold text-ink-soft hover:text-ink">
              How it works
            </a>
            <a href="#safety" className="text-sm font-semibold text-ink-soft hover:text-ink">
              Safety
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className={buttonVariants({ variant: "ghost", size: "sm" })}>
              Log in
            </Link>
            <Link href="/register" className={buttonVariants({ size: "sm" })}>
              Join free
            </Link>
          </div>
        </div>
      </header>

      {/* ----------------------------- Hero ----------------------------- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-24 h-80 w-80 rounded-full bg-secondary blur-3xl" />
        <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-primary-subtle blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div className="animate-[fade-up_0.5s_ease]">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-bold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              AI Matchmaker, built in
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Find your kind of <span className="text-brand-gradient">connection</span>.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              SWAP blends the delight of swiping with an AI Matchmaker that
              actually listens. Tell it what you want, meet real people, and
              match only when you both do.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className={buttonVariants({ size: "lg" })}>
                Create your free profile
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/discover"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Explore the app
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted">
              Adults 18+ only. Age assurance required at sign-up.
            </p>
          </div>

          <div className="relative animate-[scale-in_0.6s_ease]">
            <div className="relative mx-auto aspect-4/5 w-full max-w-md overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-raised)]">
              <Image
                src={HERO_IMAGE}
                alt="Two people laughing together on a rooftop"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/92 p-4 backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="brand-gradient flex h-10 w-10 items-center justify-center rounded-full text-white">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink">87% compatibility</p>
                    <p className="text-xs text-muted">
                      Shared love of travel, music and fitness
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------- Trust bar --------------------------- */}
      <section className="border-y border-border bg-surface-muted/60">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4">
          {[
            { k: "18+", v: "Adults only, always" },
            { k: "100%", v: "Mutual-consent matches" },
            { k: "0", v: "Exact locations shared" },
            { k: "24/7", v: "Report & moderation" },
          ].map((s) => (
            <div key={s.v}>
              <p className="text-2xl font-extrabold text-primary">{s.k}</p>
              <p className="mt-0.5 text-sm text-muted">{s.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------- Features --------------------------- */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Built for real connections
          </h2>
          <p className="mt-3 text-base text-muted">
            Every feature exists to get you from a first hello to a genuine
            conversation — safely and without games.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Card key={f.title} className="p-6 transition-transform hover:-translate-y-1">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <f.icon className="h-[22px] w-[22px]" />
              </span>
              <h3 className="mt-4 text-base font-bold text-ink">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.body}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* --------------------------- How it works ------------------------ */}
      <section id="how" className="bg-surface-muted/60 py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Three steps to your next date
            </h2>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-border bg-white p-6">
                <span className="brand-gradient flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ----------------------------- Safety ---------------------------- */}
      <section id="safety" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-success-soft px-3.5 py-1.5 text-xs font-bold text-success">
              <ShieldCheck className="h-3.5 w-3.5" />
              Trust & safety
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Designed to protect you
            </h2>
            <p className="mt-3 text-base text-muted">
              We verify adults, moderate photos, rate-limit abuse and show only
              approximate locations. You stay in control of your data.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Age assurance beyond a self-declared date of birth",
                "Photo verification and moderation",
                "Block and report with a real review process",
                "Coarse distance only — never your home address",
                "Account deletion and data-retention controls",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-soft">
                  <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-success" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Card className="p-8">
            <h3 className="text-lg font-bold text-ink">Your privacy settings</h3>
            <p className="mt-1 text-sm text-muted">
              Decide what others can see and do.
            </p>
            <div className="mt-5 space-y-3">
              {[
                { label: "Profile visibility", value: "Public" },
                { label: "Online status", value: "Visible to matches" },
                { label: "Location shown", value: "Approximate area" },
                { label: "Who can message you", value: "Matches only" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
                  <span className="text-sm text-ink-soft">{row.label}</span>
                  <span className="text-sm font-semibold text-primary">{row.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* ------------------------------- CTA ----------------------------- */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="brand-gradient mx-auto max-w-6xl overflow-hidden rounded-3xl px-8 py-14 text-center shadow-[var(--shadow-raised)]">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Ready to meet someone real?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            Create your profile in a few minutes. Free to join, always.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-white text-primary shadow-none hover:bg-white/90",
              )}
            >
              Get started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/premium"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white",
              )}
            >
              See Premium
            </Link>
          </div>
        </div>
      </section>

      {/* ----------------------------- Footer ---------------------------- */}
      <footer className="border-t border-border bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo />
            <p className="mt-2 max-w-xs text-sm text-muted">
              Find your kind of connection. Adults 18+ only.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <Link href="/settings/privacy" className="hover:text-ink">Privacy</Link>
            <Link href="/settings/safety" className="hover:text-ink">Safety</Link>
            <Link href="/premium" className="hover:text-ink">Premium</Link>
            <Link href="/admin" className="hover:text-ink">Admin</Link>
          </nav>
        </div>
        <div className="border-t border-border py-5 text-center text-xs text-faint">
          © {new Date().getFullYear()} SWAP. Demo UI for development.
        </div>
      </footer>
    </div>
  );
}
