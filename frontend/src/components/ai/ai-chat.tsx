"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Mic, Send, Sparkles } from "lucide-react";
import { Button, Card, Input, useToast } from "@/components/ui";
import { PreferenceCard } from "@/components/ai/preference-card";
import { RecommendationCard } from "@/components/ai/recommendation-card";
import { INTERESTS } from "@/lib/constants";
import { cn, clockTime } from "@/lib/utils";
import type { AIMessage, AIRecommendation, ExtractedPreferences } from "@/types";

/* ------------------------------------------------------------------
   Web Speech API (voice input)
   ------------------------------------------------------------------
   Speech recognition is not part of the standard TS DOM lib, so we
   declare the minimal surface we use. It is available in Chrome, Edge
   and Safari (webkit-prefixed) when served over HTTPS or localhost.
   Feature-detected at runtime — unsupported browsers get a clear toast.
   ------------------------------------------------------------------ */
type SpeechRecognitionResultLike = {
  isFinal: boolean;
  0: { transcript: string };
};
type SpeechRecognitionEventLike = {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
};
type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
};
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

/** Returns the browser's SpeechRecognition constructor, or null. */
function getSpeechRecognition(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/* ==================================================================
   DEV-ONLY SIMULATION
   ------------------------------------------------------------------
   Phase 1 ships a UI/UX prototype with no live AI backend, so the
   assistant replies below are SIMULATED locally by the functions in
   this file. They are deterministic helpers that only exist to make
   the flow demonstrable and must never be treated as real inference.

   In Phase 3 this component will instead call
   `POST /api/ai/matchmaker`, which is handled on the server and backed
   by Google Gemini via the official `@google/genai` SDK. API keys stay
   on the server — they are never shipped to, or read from, the browser.
   ================================================================== */

let messageIdCounter = 0;
function nextMessageId(prefix = "sim") {
  messageIdCounter += 1;
  return `${prefix}-${Date.now()}-${messageIdCounter}`;
}

/** Map a free-text mention to a canonical INTEREST label. */
function interestLabelFor(id: "travel" | "music" | "fitness") {
  return INTERESTS.find((interest) => interest.id === id)?.label ?? id;
}

/**
 * DEV-ONLY stand-in for the matchmaker model. Returns a canned reply based on
 * simple keyword matching. Two branches: an interests proposal, or a
 * clarifying question.
 */
function buildSimulatedReply(text: string): AIMessage {
  const lower = text.toLowerCase();
  const matched: ("travel" | "music" | "fitness")[] = [];
  if (/travel|trip|holiday|abroad/.test(lower)) matched.push("travel");
  if (/music|concert|song|playlist|gig/.test(lower)) matched.push("music");
  if (/fitness|gym|workout|running|\brun\b|exercise/.test(lower)) matched.push("fitness");

  if (matched.length > 0) {
    const labels = matched.map(interestLabelFor);
    const proposedPreferences: ExtractedPreferences = {
      interests: labels,
      relationshipGoals: [],
      lifestyle: matched.includes("fitness") ? ["active"] : [],
      maxDistanceKm: 25,
      confidence: 0.62 + Math.min(matched.length, 3) * 0.08,
      notes: "Interests are treated as a soft preference, not a hard filter.",
    };
    return {
      id: nextMessageId(),
      role: "assistant",
      content:
        "That helps — here's what I picked up. Please review these filters before I search; nothing is searched until you confirm.",
      createdAt: new Date().toISOString(),
      proposedPreferences,
    };
  }

  return {
    id: nextMessageId(),
    role: "assistant",
    content:
      "Happy to narrow that down. Who would you like to meet? For example: an age range, a few interests like travelling, music or fitness, and roughly how far away they can be.",
    createdAt: new Date().toISOString(),
  };
}

export function AIChat({
  initialMessages,
  recommendations,
}: {
  initialMessages: AIMessage[];
  recommendations: AIRecommendation[];
}) {
  const router = useRouter();
  const { toast } = useToast();

  const [messages, setMessages] = React.useState<AIMessage[]>(initialMessages);
  const [input, setInput] = React.useState("");
  const [thinking, setThinking] = React.useState(false);
  const [confirmedIds, setConfirmedIds] = React.useState<string[]>([]);
  const [listening, setListening] = React.useState(false);
  const [voiceSupported, setVoiceSupported] = React.useState(false);

  const bottomRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const recognitionRef = React.useRef<SpeechRecognitionLike | null>(null);

  // Keep the newest message in view as the thread grows.
  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, thinking]);

  // Detect voice support once on mount and stop any session on unmount.
  React.useEffect(() => {
    setVoiceSupported(getSpeechRecognition() !== null);
    return () => recognitionRef.current?.stop();
  }, []);

  const toggleVoice = React.useCallback(() => {
    const Ctor = getSpeechRecognition();
    if (!Ctor) {
      toast({
        tone: "warning",
        title: "Voice input isn't supported here",
        description:
          "Your browser can't do speech recognition. Try Google Chrome or Microsoft Edge.",
      });
      return;
    }

    // Second tap stops an in-progress session.
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }

    const recognition = new Ctor();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;

    const base = input.trim();
    let finalTranscript = "";

    recognition.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const transcript = result[0].transcript;
        if (result.isFinal) finalTranscript += transcript;
        else interim += transcript;
      }
      const spoken = (finalTranscript || interim).trim();
      setInput(base ? `${base} ${spoken}` : spoken);
    };

    recognition.onerror = (event) => {
      setListening(false);
      // "aborted" fires when we stop deliberately — not a real error.
      if (event.error === "aborted") return;
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        toast({
          tone: "error",
          title: "Microphone blocked",
          description:
            "Allow microphone access for this site (lock icon in Chrome), then try again.",
        });
        return;
      }
      toast({
        tone: "error",
        title: "Voice input error",
        description: `Speech recognition failed (${event.error}).`,
      });
    };

    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    try {
      recognition.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  }, [input, listening, toast]);

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || thinking) return;

    const userMessage: AIMessage = {
      id: nextMessageId("user"),
      role: "user",
      content: text,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setThinking(true);

    // DEV-ONLY: simulate a ~900ms "thinking" pause before a canned reply.
    window.setTimeout(() => {
      setMessages((prev) => [...prev, buildSimulatedReply(text)]);
      setThinking(false);
    }, 900);
  };

  const handleConfirm = (message: AIMessage) => {
    if (!message.proposedPreferences) return;
    setConfirmedIds((prev) => [...prev, message.id]);
    setMessages((prev) => [
      ...prev,
      {
        id: nextMessageId(),
        role: "assistant",
        content:
          "Great — here are profiles from our database that fit those preferences. The scores come from our transparent ranking algorithm, so treat them as a guide rather than a guarantee. You choose who to like.",
        createdAt: new Date().toISOString(),
        recommendations,
      },
    ]);
  };

  const handleAdjust = (message: AIMessage) => {
    setMessages((prev) => [
      ...prev,
      {
        id: nextMessageId(),
        role: "assistant",
        content:
          "No problem — tell me what you'd like to change (age range, interests, distance or goals) and I'll update the filters.",
        createdAt: new Date().toISOString(),
      },
    ]);
    inputRef.current?.focus();
  };

  const handleLike = (recommendation: AIRecommendation) => {
    // Likes are never sent automatically — this UI only acknowledges the tap.
    // Phase 3 will POST the like to the API after explicit user approval.
    toast({
      tone: "success",
      title: `Like sent to ${recommendation.profile.firstName}`,
      description:
        "Demo only — Phase 3 posts this like to the backend after your approval.",
    });
  };

  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="h-[min(60vh,560px)] overflow-y-auto px-4 py-5 sm:px-5">
        <div className="space-y-5">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              locked={confirmedIds.includes(message.id)}
              onConfirm={handleConfirm}
              onAdjust={handleAdjust}
              onView={(recommendation) =>
                router.push(`/profile/${recommendation.profile.id}`)
              }
              onLike={handleLike}
            />
          ))}

          {thinking && <TypingIndicator />}

          <div ref={bottomRef} />
        </div>
      </div>

      <div className="border-t border-border p-3 sm:p-4">
        <form onSubmit={send} className="flex items-center gap-2">
          <Button
            type="button"
            variant={listening ? "primary" : "outline"}
            size="icon"
            disabled={thinking}
            aria-label={listening ? "Stop voice input" : "Start voice input"}
            aria-pressed={listening}
            title={
              voiceSupported
                ? listening
                  ? "Stop listening"
                  : "Speak your preferences"
                : "Voice input needs Chrome or Edge"
            }
            onClick={toggleVoice}
            className={cn("shrink-0", listening && "animate-pulse")}
          >
            <Mic className="h-5 w-5" aria-hidden />
          </Button>

          <div className="flex-1">
            <Input
              ref={inputRef}
              aria-label="Message the AI Matchmaker"
              placeholder="Describe who you'd like to meet…"
              value={input}
              disabled={thinking}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>

          <Button
            type="submit"
            size="icon"
            disabled={thinking || input.trim().length === 0}
            aria-label="Send message"
            className="shrink-0"
          >
            <Send className="h-5 w-5" aria-hidden />
          </Button>
        </form>
        <p className="mt-2 text-xs text-muted">
          {voiceSupported
            ? listening
              ? "Listening… tap the mic to stop."
              : "Tap the mic to speak, or type your message."
            : "Voice input works in Chrome or Edge — you can still type."}
        </p>
      </div>
    </Card>
  );
}

function ChatMessage({
  message,
  locked,
  onConfirm,
  onAdjust,
  onView,
  onLike,
}: {
  message: AIMessage;
  locked: boolean;
  onConfirm: (message: AIMessage) => void;
  onAdjust: (message: AIMessage) => void;
  onView: (recommendation: AIRecommendation) => void;
  onLike: (recommendation: AIRecommendation) => void;
}) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex gap-2.5", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <span
          className="brand-gradient mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
          aria-hidden
        >
          <Sparkles className="h-4 w-4" />
        </span>
      )}

      <div
        className={cn(
          "min-w-0 space-y-2",
          isUser ? "max-w-[85%] items-end" : "max-w-[92%]",
        )}
      >
        <div
          className={cn(
            "rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
            isUser
              ? "bg-primary text-white"
              : "border border-border bg-white text-ink",
          )}
        >
          <p className="whitespace-pre-line">{message.content}</p>
        </div>

        <time
          dateTime={message.createdAt}
          className={cn("block text-[11px] text-faint", isUser && "text-right")}
        >
          {clockTime(message.createdAt)}
        </time>

        {message.proposedPreferences && (
          <PreferenceCard
            preferences={message.proposedPreferences}
            locked={locked}
            onConfirm={() => onConfirm(message)}
            onAdjust={() => onAdjust(message)}
          />
        )}

        {message.recommendations && message.recommendations.length > 0 && (
          <div className="space-y-3">
            {message.recommendations.map((recommendation) => (
              <RecommendationCard
                key={recommendation.profile.id}
                recommendation={recommendation}
                onView={() => onView(recommendation)}
                onLike={() => onLike(recommendation)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex gap-2.5">
      <span
        className="brand-gradient mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
        aria-hidden
      >
        <Sparkles className="h-4 w-4" />
      </span>
      <div
        role="status"
        aria-label="Assistant is typing"
        className="rounded-2xl border border-border bg-white px-4 py-3"
      >
        <span className="flex items-center gap-1">
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              className="h-1.5 w-1.5 rounded-full bg-muted animate-typing"
              style={{ animationDelay: `${index * 0.15}s` }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
