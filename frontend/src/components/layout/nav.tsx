"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Crown,
  Flame,
  Heart,
  MessageCircle,
  Search,
  Sparkles,
  User,
  type LucideIcon,
} from "lucide-react";
import { Avatar } from "@/components/ui";
import { Logo } from "@/components/common/logo";
import { DESKTOP_NAV, MOBILE_NAV, type NavItem } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ICONS: Record<NavItem["icon"], LucideIcon> = {
  flame: Flame,
  sparkles: Sparkles,
  heart: Heart,
  "message-circle": MessageCircle,
  user: User,
  crown: Crown,
  bell: Bell,
};

export const resolveNavIcon = (name: NavItem["icon"]) => ICONS[name];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/* ----------------------------- Sidebar (desktop) ----------------------------- */

export function SideNav({
  unreadMessages = 0,
  unreadNotifications = 0,
}: {
  unreadMessages?: number;
  unreadNotifications?: number;
}) {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-white px-4 py-6 lg:flex">
      <div className="px-2">
        <Logo />
      </div>

      <nav className="mt-8 flex-1 space-y-1">
        {DESKTOP_NAV.map((item) => {
          const Icon = ICONS[item.icon];
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                active
                  ? "bg-secondary text-primary"
                  : "text-ink-soft hover:bg-surface-muted hover:text-ink",
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5 transition-transform group-hover:scale-105",
                  active ? "text-primary" : "text-muted",
                )}
              />
              <span className="flex-1">{item.label}</span>
              {item.href === "/messages" && unreadMessages > 0 && (
                <span className="rounded-full bg-primary px-1.5 text-[11px] font-bold leading-5 text-white">
                  {unreadMessages}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3">
        <Link
          href="/search"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:bg-surface-muted hover:text-ink"
        >
          <Search className="h-5 w-5 text-muted" />
          Search & filters
        </Link>
        <Link
          href="/notifications"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:bg-surface-muted hover:text-ink"
        >
          <Bell className="h-5 w-5 text-muted" />
          Notifications
          {unreadNotifications > 0 && (
            <span className="ml-auto rounded-full bg-primary px-1.5 text-[11px] font-bold leading-5 text-white">
              {unreadNotifications}
            </span>
          )}
        </Link>

        <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface-muted/60 p-3">
          <Avatar name="Aditi" size="md" online />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-ink">Aditi</p>
            <p className="truncate text-xs text-muted">Free plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ----------------------------- Bottom nav (mobile) ----------------------------- */

export function BottomNav({ unreadMessages = 0 }: { unreadMessages?: number }) {
  const pathname = usePathname();
  return (
    <nav className="glass-nav safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-border lg:hidden">
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2 py-1.5">
        {MOBILE_NAV.map((item) => {
          const Icon = ICONS[item.icon];
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 text-[11px] font-semibold transition-colors",
                  active ? "text-primary" : "text-muted",
                )}
              >
                <Icon className="h-[22px] w-[22px]" />
                <span>{item.label}</span>
                {item.href === "/messages" && unreadMessages > 0 && (
                  <span className="absolute right-3 top-0.5 h-2 w-2 rounded-full bg-primary" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
