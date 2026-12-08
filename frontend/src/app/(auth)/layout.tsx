import type { ReactNode } from "react";
import { Heart, ShieldCheck, Sparkles } from "lucide-react";
import { Logo } from "@/components/common/logo";

const VALUE_POINTS = [
  {
    icon: Sparkles,
    title: "An AI Matchmaker that explains itself",
    body: "Describe who you're looking for in plain language and SWAP turns it into real, transparent filters.",
  },
  {
    icon: Heart,
    title: "Matches only when you both say yes",
    body: "No one-sided likes and no guessing — a conversation starts only when the interest is mutual.",
  },
  {
    icon: ShieldCheck,
    title: "Verified adults, 18+",
    body: "Age assurance and photo verification keep SWAP a grown-up, safer place to meet people.",
  },
];

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh grid-cols-1 lg:grid-cols-2">
      {/* ------------------------ Brand panel (lg+) ------------------------ */}
      <aside className="relative hidden overflow-hidden bg-secondary p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary-soft blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-primary-subtle blur-3xl" />

        <div className="relative">
          <Logo />
        </div>

        <div className="relative max-w-md">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-ink">
            Find Your Kind of{" "}
            <span className="text-brand-gradient">Connection</span>.
          </h1>
          <ul className="mt-10 space-y-6">
            {VALUE_POINTS.map((point) => (
              <li key={point.title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-primary shadow-[var(--shadow-card)]">
                  <point.icon className="h-[22px] w-[22px]" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{point.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {point.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs font-medium text-muted">
          Demo interface for development. Adults 18+ only.
        </p>
      </aside>

      {/* ---------------------------- Form area ---------------------------- */}
      <div className="flex min-h-dvh flex-col bg-white">
        <header className="flex items-center justify-center px-5 py-6 lg:hidden">
          <Logo />
        </header>

        <main
          id="main"
          className="flex flex-1 flex-col justify-center px-5 pb-8 sm:px-8"
        >
          <div className="mx-auto w-full max-w-md">{children}</div>
        </main>

        <footer className="px-5 pb-6 text-center sm:px-8">
          <p className="text-xs font-medium text-muted">Adults 18+ only.</p>
        </footer>
      </div>
    </div>
  );
}
