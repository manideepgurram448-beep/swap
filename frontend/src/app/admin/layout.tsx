"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, CreditCard, Flag, LayoutDashboard, Users } from "lucide-react";
import { Logo } from "@/components/common/logo";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/utils";

const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/users", label: "Users", icon: Users, exact: false },
  { href: "/admin/reports", label: "Reports", icon: Flag, exact: false },
  { href: "/admin/payments", label: "Payments", icon: CreditCard, exact: false },
];

function isActive(pathname: string, href: string, exact: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-dvh bg-background">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-ink lg:flex">
        <div className="flex items-center gap-2.5 px-5 pt-6">
          <Logo href="/admin" showWordmark={false} />
          <span className="font-display text-xl font-extrabold tracking-tight text-white">
            SWAP
          </span>
        </div>
        <p className="px-5 pb-4 pt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
          Admin console
        </p>

        <nav aria-label="Admin" className="flex-1 space-y-1 px-3">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(pathname, item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-primary text-white"
                    : "text-white/70 hover:bg-white/5 hover:text-white",
                )}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-white/10 p-4">
          <Badge tone="neutral" className="bg-white/10 text-white/80">
            Role: Super admin
          </Badge>
          <Link
            href="/discover"
            className="flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to SWAP
          </Link>
        </div>
      </aside>

      {/* Mobile header + horizontal nav */}
      <header className="bg-ink px-4 pt-5 lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Logo href="/admin" showWordmark={false} />
            <span className="font-display text-lg font-extrabold tracking-tight text-white">
              SWAP
            </span>
          </div>
          <Link
            href="/discover"
            className="flex items-center gap-1.5 text-xs font-semibold text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            Back to SWAP
          </Link>
        </div>
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
          Admin console
        </p>
        <nav
          aria-label="Admin"
          className="no-scrollbar -mx-4 mt-3 flex gap-1 overflow-x-auto px-4 pb-3"
        >
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(pathname, item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
                  active
                    ? "bg-primary text-white"
                    : "text-white/70 hover:bg-white/5 hover:text-white",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Main content */}
      <div className="lg:pl-64">
        <div className="glass-nav sticky top-0 z-30 border-b border-border">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="truncate text-sm text-muted">
              Signed in as{" "}
              <span className="font-semibold text-ink">admin@swap.demo</span>
            </p>
            <Badge tone="info">Demo data</Badge>
          </div>
        </div>
        <main id="main" className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
          {children}
        </main>
      </div>
    </div>
  );
}
