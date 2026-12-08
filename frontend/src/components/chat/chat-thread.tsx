"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  EllipsisVertical,
  MessageCircle,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { Avatar, Button, buttonVariants, CardSkeleton, EmptyState, Modal, useToast } from "@/components/ui";
import {
  ChatInput,
  MessageBubble,
  TypingIndicator,
  chatDateLabel,
} from "@/components/chat/message-bubble";
import { DEMO_MATCHES } from "@/lib/mock-data";
import { api } from "@/services/api";
import { clockTime, cn } from "@/lib/utils";
import type { Message } from "@/types";

/**
 * DEV-ONLY: canned peer replies for the local send simulation below.
 * Removed entirely once real-time messaging lands (Phase 5).
 */
const CANNED_REPLIES = [
  "Okay, you have my full attention.",
  "That sounds lovely — tell me more.",
  "Haha, I was thinking the exact same thing.",
  "Great point. Let's make it happen sometime.",
  "Sold. I'm in.",
];

interface DayGroup {
  key: string;
  label: string;
  messages: Message[];
}

/** Split a flat message list into day buckets for the date dividers. */
function groupByDay(messages: Message[]): DayGroup[] {
  const groups: DayGroup[] = [];
  for (const message of messages) {
    const key = new Date(message.createdAt).toDateString();
    const last = groups[groups.length - 1];
    if (last && last.key === key) {
      last.messages.push(message);
    } else {
      groups.push({
        key,
        label: chatDateLabel(message.createdAt),
        messages: [message],
      });
    }
  }
  return groups;
}

export function ChatThread({ matchId }: { matchId: string }) {
  const { toast } = useToast();

  // The match is resolved from the demo dataset; Phase 5 fetches it by id.
  const match = React.useMemo(
    () => DEMO_MATCHES.find((m) => m.id === matchId),
    [matchId],
  );

  const [messages, setMessages] = React.useState<Message[] | null>(null);
  const [peerTyping, setPeerTyping] = React.useState(false);
  const [optionsOpen, setOptionsOpen] = React.useState(false);

  const scrollRef = React.useRef<HTMLDivElement>(null);
  const timeouts = React.useRef<number[]>([]);

  // Load the conversation for this match.
  React.useEffect(() => {
    let active = true;
    setMessages(null);
    setPeerTyping(false);
    api.getMessages(matchId).then((result) => {
      if (active) setMessages(result);
    });
    return () => {
      active = false;
    };
  }, [matchId]);

  // Clear any pending DEV-ONLY timers when the thread unmounts / match changes.
  React.useEffect(() => {
    const pending = timeouts.current;
    return () => {
      pending.forEach((id) => window.clearTimeout(id));
      pending.length = 0;
    };
  }, [matchId]);

  // Keep the newest message (and typing indicator) in view.
  React.useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, peerTyping]);

  const setStatus = React.useCallback((id: string, status: Message["status"]) => {
    setMessages((prev) =>
      prev ? prev.map((m) => (m.id === id ? { ...m, status } : m)) : prev,
    );
  }, []);

  const handleSend = React.useCallback(
    (text: string) => {
      if (!match) return;

      const outgoing: Message = {
        id: `local-${Date.now()}`,
        matchId,
        senderId: "me",
        body: text,
        createdAt: new Date().toISOString(),
        status: "sending",
      };
      setMessages((prev) => [...(prev ?? []), outgoing]);

      /* ⚠️ DEV-ONLY SIMULATION — NOT REAL-TIME.
         Phase 1 has no socket server, so these timers fake the delivery
         lifecycle (sending → sent → read) and a single canned peer reply
         purely so the UI can be reviewed. Phase 5 replaces this block with a
         Socket.IO client that emits "message:send" and listens for
         "message:delivered", "message:read" and "typing" events. Do not ship. */
      const reply =
        CANNED_REPLIES[Math.floor(Math.random() * CANNED_REPLIES.length)];

      timeouts.current.push(
        window.setTimeout(() => setStatus(outgoing.id, "sent"), 500),
        window.setTimeout(() => setStatus(outgoing.id, "read"), 1300),
        window.setTimeout(() => setPeerTyping(true), 1400),
        window.setTimeout(() => {
          setPeerTyping(false);
          setMessages((prev) => [
            ...(prev ?? []),
            {
              id: `peer-${Date.now()}`,
              matchId,
              senderId: match.profile.id,
              body: reply,
              createdAt: new Date().toISOString(),
              status: "read",
            },
          ]);
        }, 2900),
      );
    },
    [match, matchId, setStatus],
  );

  if (!match) {
    return (
      <div className="px-4 py-10 sm:px-6">
        <EmptyState
          icon={<TriangleAlert className="h-6 w-6" />}
          title="Conversation not found"
          description="This match may have been removed. Head back to your messages to pick another conversation."
          action={
            <Link href="/messages" className={buttonVariants()}>
              Back to messages
            </Link>
          }
        />
      </div>
    );
  }

  const profile = match.profile;
  const isOnline = profile.isOnline;
  const groups = messages ? groupByDay(messages) : [];

  const handleUnmatch = () => {
    setOptionsOpen(false);
    toast({
      tone: "warning",
      title: "Unmatched (demo)",
      description: `In the live app you and ${profile.firstName} would no longer match. This is a demo UI.`,
    });
  };

  const handleBlockReport = () => {
    setOptionsOpen(false);
    toast({
      tone: "info",
      title: "Blocked & reported (demo)",
      description: "Our safety team would review this report. No data was actually changed.",
    });
  };

  return (
    <div className="flex h-[calc(100dvh_-_5rem)] flex-col bg-background lg:h-dvh">
      {/* ---------------------------- Header ---------------------------- */}
      <header className="flex items-center gap-2 border-b border-border bg-white/90 px-3 py-2.5 backdrop-blur sm:px-4">
        <Link
          href="/messages"
          aria-label="Back to messages"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-surface-muted hover:text-ink lg:hidden"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>

        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Avatar
            name={profile.firstName}
            src={profile.photos[0]?.url}
            online={isOnline}
            size="md"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-ink">
              {profile.firstName}
            </p>
            <p
              className={cn(
                "truncate text-xs",
                isOnline ? "text-success" : "text-muted",
              )}
            >
              {isOnline ? "Online now" : profile.lastActiveLabel}
            </p>
          </div>
        </div>

        <Button
          size="icon-sm"
          variant="ghost"
          aria-label="Conversation options"
          onClick={() => setOptionsOpen(true)}
        >
          <EllipsisVertical className="h-5 w-5" />
        </Button>
      </header>

      {/* ---------------------------- Messages --------------------------- */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
        {messages === null ? (
          <div className="space-y-3">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : messages.length === 0 ? (
          <EmptyState
            icon={<MessageCircle className="h-6 w-6" />}
            title="Say hello"
            description={`You matched with ${profile.firstName}. Send the first message to get the conversation going.`}
          />
        ) : (
          <div className="space-y-1">
            {groups.map((group) => (
              <div key={group.key} className="space-y-1.5 py-2">
                <div className="flex justify-center py-1">
                  <span className="rounded-full bg-surface-muted px-3 py-1 text-[11px] font-semibold text-muted">
                    {group.label}
                  </span>
                </div>

                {group.messages.map((message, index) => {
                  const isOwn = message.senderId === "me";
                  const isRunEnd =
                    index === group.messages.length - 1 ||
                    group.messages[index + 1].senderId !== message.senderId;

                  return (
                    <React.Fragment key={message.id}>
                      <MessageBubble message={message} isOwn={isOwn} />
                      {isRunEnd && (
                        <p
                          className={cn(
                            "px-1 text-[11px] text-faint",
                            isOwn ? "text-right" : "text-left",
                          )}
                        >
                          {clockTime(message.createdAt)}
                        </p>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            ))}

            {peerTyping && (
              <div className="pt-1">
                <TypingIndicator name={profile.firstName} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* ---------------------------- Composer --------------------------- */}
      <div className="safe-bottom border-t border-border bg-white px-4 py-3 sm:px-6">
        <p className="mb-2 flex items-center justify-center gap-1.5 text-[11px] text-muted">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
          Only matched users can communicate.
        </p>
        <ChatInput onSend={handleSend} disabled={!match} />
      </div>

      {/* --------------------------- Options ----------------------------- */}
      <Modal
        open={optionsOpen}
        onClose={() => setOptionsOpen(false)}
        title={`Options for ${profile.firstName}`}
        description="Manage this conversation"
      >
        <div className="space-y-3">
          <Button variant="danger" className="w-full" onClick={handleUnmatch}>
            Unmatch
          </Button>
          <Button variant="outline" className="w-full" onClick={handleBlockReport}>
            Block &amp; report
          </Button>
          <p className="rounded-xl bg-warning-soft px-3.5 py-3 text-xs font-medium text-warning">
            Unmatching removes this conversation for both people.
          </p>
        </div>
      </Modal>
    </div>
  );
}
