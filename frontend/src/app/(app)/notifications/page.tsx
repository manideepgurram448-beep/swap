"use client";

import * as React from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Bell,
  Crown,
  Heart,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import {
  Avatar,
  Button,
  CardSkeleton,
  Counter,
  EmptyState,
  Tab,
  TabPanel,
  Tabs,
  TabsList,
} from "@/components/ui";
import { api } from "@/services/api";
import { cn, relativeTime } from "@/lib/utils";
import type { AppNotification, NotificationType } from "@/types";

type IconComponent = typeof Heart;

const TYPE_ICON: Record<NotificationType, IconComponent> = {
  like: Heart,
  match: Heart,
  message: MessageCircle,
  verification: BadgeCheck,
  subscription: Crown,
  safety: ShieldAlert,
};

const TYPE_TINT: Record<NotificationType, string> = {
  like: "bg-secondary text-primary",
  match: "bg-secondary text-primary",
  message: "bg-info-soft text-info",
  verification: "bg-info-soft text-info",
  subscription: "bg-warning-soft text-warning",
  safety: "bg-danger-soft text-danger",
};

function NotificationRow({ item }: { item: AppNotification }) {
  const Icon = TYPE_ICON[item.type];
  return (
    <Link
      href={item.href ?? "/"}
      className="flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-surface-muted"
    >
      <span
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
          TYPE_TINT[item.type],
        )}
      >
        <Icon className="h-5 w-5" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          {item.actor && (
            <Avatar
              name={item.actor.firstName}
              src={item.actor.photoUrl}
              size="xs"
            />
          )}
          <p className="truncate text-sm font-semibold text-ink">
            {item.title}
          </p>
        </div>
        <p className="mt-0.5 line-clamp-2 text-sm text-muted">{item.body}</p>
        <p className="mt-1 text-xs text-faint">
          {relativeTime(item.createdAt)}
        </p>
      </div>

      {!item.isRead && (
        <span
          aria-label="Unread"
          className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary"
        />
      )}
    </Link>
  );
}

export default function NotificationsPage() {
  const [items, setItems] = React.useState<AppNotification[] | null>(null);

  React.useEffect(() => {
    let active = true;
    api.getNotifications().then((result) => {
      if (active) setItems(result);
    });
    return () => {
      active = false;
    };
  }, []);

  const loading = items === null;
  const notifications = items ?? [];
  const unread = notifications.filter((notification) => !notification.isRead);

  const markAllRead = () => {
    setItems((prev) => (prev ?? []).map((item) => ({ ...item, isRead: true })));
  };

  return (
    <>
      <TopBar
        title="Notifications"
        subtitle={
          loading
            ? "Loading…"
            : unread.length > 0
              ? `${unread.length} unread`
              : "You're all caught up"
        }
        right={
          <Button
            size="sm"
            variant="ghost"
            onClick={markAllRead}
            disabled={loading || unread.length === 0}
          >
            Mark all as read
          </Button>
        }
      />

      <div className="px-4 py-6 sm:px-6">
        <Tabs defaultValue="all">
          <TabsList>
            <Tab value="all">All</Tab>
            <Tab value="unread">
              <span className="flex items-center gap-1.5">
                Unread
                {unread.length > 0 && <Counter>{unread.length}</Counter>}
              </span>
            </Tab>
          </TabsList>

          <TabPanel value="all" className="mt-4">
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, index) => (
                  <CardSkeleton key={index} />
                ))}
              </div>
            ) : notifications.length === 0 ? (
              <EmptyState
                icon={<Bell className="h-6 w-6" />}
                title="No notifications yet"
                description="Likes, matches, messages and account updates will appear here."
              />
            ) : (
              <div className="space-y-1">
                {notifications.map((item) => (
                  <NotificationRow key={item.id} item={item} />
                ))}
              </div>
            )}
          </TabPanel>

          <TabPanel value="unread" className="mt-4">
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <CardSkeleton key={index} />
                ))}
              </div>
            ) : unread.length === 0 ? (
              <EmptyState
                icon={<Bell className="h-6 w-6" />}
                title="No unread notifications"
                description="You've read everything. New activity will show up here."
              />
            ) : (
              <div className="space-y-1">
                {unread.map((item) => (
                  <NotificationRow key={item.id} item={item} />
                ))}
              </div>
            )}
          </TabPanel>
        </Tabs>
      </div>
    </>
  );
}
