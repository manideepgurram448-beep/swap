"use client";

import * as React from "react";
import { Check, CheckCheck, Clock, Send } from "lucide-react";
import { Button, Textarea } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Message } from "@/types";

/**
 * Label for a chat day divider.
 * Returns "Today" / "Yesterday" for recent days, otherwise a localised long date.
 */
export function chatDateLabel(iso: string) {
  const date = new Date(iso);
  const now = new Date();
  const startOfDay = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diffDays = Math.round(
    (startOfDay(now) - startOfDay(date)) / 86_400_000,
  );

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";

  return date.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

const STATUS_LABEL: Record<Message["status"], string> = {
  sending: "Sending",
  sent: "Sent",
  read: "Read",
};

/** A single chat bubble. Own messages are right-aligned and brand-coloured. */
export function MessageBubble({
  message,
  isOwn,
}: {
  message: Message;
  isOwn: boolean;
}) {
  return (
    <div className={cn("flex w-full", isOwn ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isOwn
            ? "rounded-br-md bg-primary text-white"
            : "rounded-bl-md border border-border bg-white text-ink",
        )}
      >
        <p className="whitespace-pre-wrap break-words">{message.body}</p>

        {isOwn && (
          <span className="mt-1 flex items-center justify-end">
            {message.status === "sending" && (
              <Clock className="h-3.5 w-3.5 text-white/70" aria-hidden />
            )}
            {message.status === "sent" && (
              <Check className="h-3.5 w-3.5 text-white/85" aria-hidden />
            )}
            {message.status === "read" && (
              <CheckCheck className="h-3.5 w-3.5 text-white/90" aria-hidden />
            )}
            <span className="sr-only">{STATUS_LABEL[message.status]}</span>
          </span>
        )}
      </div>
    </div>
  );
}

/** Three animated dots shown while the other person is typing. */
export function TypingIndicator({ name }: { name?: string }) {
  return (
    <div className="flex justify-start">
      <span
        role="status"
        aria-label={name ? `${name} is typing` : "Typing"}
        className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-border bg-white px-4 py-3"
      >
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            aria-hidden
            className="h-1.5 w-1.5 rounded-full bg-faint animate-[typing_1.2s_ease-in-out_infinite]"
            style={{ animationDelay: `${index * 0.18}s` }}
          />
        ))}
      </span>
    </div>
  );
}

/** Controlled composer with Enter-to-send (Shift+Enter inserts a newline). */
export function ChatInput({
  onSend,
  disabled,
}: {
  onSend: (text: string) => void;
  disabled?: boolean;
}) {
  const [value, setValue] = React.useState("");
  const canSend = value.trim().length > 0 && !disabled;

  const submit = () => {
    if (!canSend) return;
    onSend(value.trim());
    setValue("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <div className="flex items-end gap-2">
      <Textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
        rows={1}
        aria-label="Message"
        placeholder="Write a message…"
        disabled={disabled}
        className="min-h-11 max-h-32 flex-1 py-2.5"
      />
      <Button
        type="button"
        size="icon"
        aria-label="Send message"
        onClick={submit}
        disabled={!canSend}
        className="shrink-0"
      >
        <Send className="h-5 w-5" />
      </Button>
    </div>
  );
}
