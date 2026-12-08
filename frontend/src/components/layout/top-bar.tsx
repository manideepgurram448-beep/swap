"use client";

import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { Avatar, Button } from "@/components/ui";
import { Logo } from "@/components/common/logo";
import { cn } from "@/lib/utils";

export function TopBar({
  title,
  subtitle,
  unreadNotifications = 0,
  showMobileLogo = true,
  right,
  className,
}: {
  title?: string;
  subtitle?: string;
  unreadNotifications?: number;
  showMobileLogo?: boolean;
  right?: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "glass-nav sticky top-0 z-20 border-b border-border",
        className,
      )}
    >
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        {showMobileLogo && (
          <div className="lg:hidden">
            <Logo showWordmark={false} />
          </div>
        )}

        {title ? (
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-extrabold text-ink">{title}</h1>
            {subtitle && (
              <p className="truncate text-xs text-muted">{subtitle}</p>
            )}
          </div>
        ) : (
          <div className="flex-1" />
        )}

        <div className="flex items-center gap-1.5">
          {right}
          <Link
            href="/search"
            aria-label="Search and filters"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-muted hover:text-ink sm:inline-flex"
          >
            <Search className="h-5 w-5" />
          </Link>
          <Link
            href="/notifications"
            aria-label="Notifications"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-muted hover:text-ink"
          >
            <Bell className="h-5 w-5" />
            {unreadNotifications > 0 && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
            )}
          </Link>
          <Link
            href="/premium"
            className="hidden sm:block"
            aria-label="Upgrade to Premium"
          >
            <Button size="sm" variant="secondary">
              Upgrade
            </Button>
          </Link>
          <Link href="/profile" aria-label="Your profile" className="lg:hidden">
            <Avatar name="Aditi" size="sm" online />
          </Link>
        </div>
      </div>
    </header>
  );
}
