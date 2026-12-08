"use client";

import * as React from "react";
import { Check, ChevronDown, ShieldCheck, Sparkles, X } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { Button, Card, CardContent, ErrorState, PageLoader } from "@/components/ui";
import { AIChat } from "@/components/ai/ai-chat";
import { api } from "@/services/api";
import { cn } from "@/lib/utils";
import type { AIMessage, AIRecommendation } from "@/types";

const GUARDRAILS = [
  "Never invents profiles or fake compatibility scores — every suggestion comes from a real database record.",
  "Never sends likes for you — every like needs your explicit approval.",
  "Never creates a match without mutual consent from both people.",
  "Never shares exact locations or other private information.",
];

const MATCHING_FACTORS = [
  {
    title: "Mutual preferences",
    body: "Both people's stated preferences are taken into account, not just yours.",
  },
  {
    title: "Shared interests",
    body: "How much overlap there is between the interests you and they selected.",
  },
  {
    title: "Relationship goals",
    body: "Whether you're both looking for the same kind of connection.",
  },
  {
    title: "Lifestyle compatibility",
    body: "Alignment across lifestyle tags such as active, social or homebody.",
  },
  {
    title: "Age preferences",
    body: "How each person's age sits within the other's preferred range.",
  },
  {
    title: "Approximate location radius",
    body: "A coarse distance estimate only — never your exact location.",
  },
];

export default function AIMatchmakerPage() {
  const [messages, setMessages] = React.useState<AIMessage[] | null>(null);
  const [recommendations, setRecommendations] = React.useState<
    AIRecommendation[] | null
  >(null);
  const [error, setError] = React.useState(false);
  const [attempt, setAttempt] = React.useState(0);
  const [infoOpen, setInfoOpen] = React.useState(true);
  const [howOpen, setHowOpen] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    setError(false);
    setMessages(null);
    setRecommendations(null);

    Promise.all([api.getAIConversation(), api.getAIRecommendations()])
      .then(([conversation, recs]) => {
        if (!active) return;
        setMessages(conversation);
        setRecommendations(recs);
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  const loading = messages === null || recommendations === null;

  return (
    <>
      <TopBar title="AI Matchmaker" subtitle="Describe who you're looking for" />

      <div className="space-y-4 px-4 py-6 sm:px-6">
        {error ? (
          <ErrorState
            title="Couldn't load the AI Matchmaker"
            description="We couldn't start the conversation right now. Please try again."
            action={
              <Button
                variant="secondary"
                onClick={() => setAttempt((n) => n + 1)}
              >
                Try again
              </Button>
            }
          />
        ) : loading ? (
          <PageLoader label="Setting up your matchmaker…" />
        ) : (
          <>
            {infoOpen && (
              <Card className="border-secondary bg-secondary">
                <CardContent className="p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <span
                      className="brand-gradient flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white"
                      aria-hidden
                    >
                      <Sparkles className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-sm font-bold text-ink">
                          What the AI Matchmaker does
                        </h2>
                        <button
                          type="button"
                          onClick={() => setInfoOpen(false)}
                          aria-label="Dismiss introduction"
                          className="text-muted transition-colors hover:text-ink"
                        >
                          <X className="h-4 w-4" aria-hidden />
                        </button>
                      </div>
                      <p className="mt-1 text-sm text-ink-soft">
                        Describe who you&rsquo;re looking for in your own words.
                        The assistant turns that into search filters you review
                        and confirm — it never searches or likes anyone on its
                        own.
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {GUARDRAILS.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-ink-soft"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success"
                              aria-hidden
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <AIChat
              initialMessages={messages}
              recommendations={recommendations}
            />

            <Card>
              <button
                type="button"
                onClick={() => setHowOpen((v) => !v)}
                aria-expanded={howOpen}
                className="flex w-full items-center justify-between gap-3 p-5 text-left"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-muted text-muted"
                    aria-hidden
                  >
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink">
                      How matching works
                    </p>
                    <p className="text-xs text-muted">
                      The factors behind every score
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-muted transition-transform",
                    howOpen && "rotate-180",
                  )}
                  aria-hidden
                />
              </button>

              {howOpen && (
                <CardContent className="pt-0 animate-[fade-in_0.2s_ease]">
                  <p className="text-sm text-ink-soft">
                    Match scores come from a transparent backend algorithm
                    (spec §8). We compare each pair across the following
                    factors:
                  </p>
                  <ul className="mt-3 space-y-2">
                    {MATCHING_FACTORS.map((factor) => (
                      <li key={factor.title} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-success"
                          aria-hidden
                        />
                        <span className="text-sm text-ink-soft">
                          <span className="font-semibold text-ink">
                            {factor.title}
                          </span>{" "}
                          — {factor.body}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 rounded-xl bg-surface-muted p-3 text-xs text-muted">
                    A score is a helpful signal, not scientific certainty.
                    Sensitive characteristics are never used to rank or filter
                    people.
                  </p>
                </CardContent>
              )}
            </Card>
          </>
        )}
      </div>
    </>
  );
}
