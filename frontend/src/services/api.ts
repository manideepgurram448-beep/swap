/* ==================================================================
   SWAP — frontend service layer (Phase 1)
   ------------------------------------------------------------------
   Phase 1 has no live backend yet, so every function resolves against
   the DEV-ONLY demo data in `lib/mock-data`. Each function deliberately
   mirrors the eventual REST contract documented in `docs/api.md` so
   that swapping the implementation for real `fetch` calls in later
   phases is a one-file change.

   ⚠️  DEV ONLY — these functions never mutate a database and must not
   be treated as a source of truth in production.
   ================================================================== */

import {
  DEMO_AI_MESSAGES,
  DEMO_AI_RECOMMENDATIONS,
  DEMO_CURRENT_USER,
  DEMO_LIKED_YOU,
  DEMO_MATCHES,
  DEMO_MESSAGES,
  DEMO_NOTIFICATIONS,
  DEMO_PROFILES,
  DEMO_REPORTS,
} from "@/lib/mock-data";
import type {
  AIMessage,
  AppNotification,
  CurrentUserProfile,
  MatchRecord,
  Message,
  PublicProfile,
} from "@/types";

/** Simulated network latency so loading states are visible in dev. */
function delay<T>(value: T, ms = 380): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export interface DiscoverFilters {
  ageMin: number;
  ageMax: number;
  maxDistanceKm: number;
  interests: string[];
  relationshipGoals: string[];
}

export const api = {
  /* ---- profiles ---- */
  async getMyProfile(): Promise<CurrentUserProfile> {
    return delay(DEMO_CURRENT_USER);
  },

  async getDiscoverable(filters?: Partial<DiscoverFilters>): Promise<PublicProfile[]> {
    let results = DEMO_PROFILES.filter(
      (p) => p.id !== DEMO_CURRENT_USER.id,
    );
    if (filters) {
      results = results.filter((p) => {
        if (filters.ageMin != null && p.age < filters.ageMin) return false;
        if (filters.ageMax != null && p.age > filters.ageMax) return false;
        if (
          filters.interests?.length &&
          !p.interests.some((i) => filters.interests!.includes(i.id))
        ) {
          return false;
        }
        if (
          filters.relationshipGoals?.length &&
          !filters.relationshipGoals.includes(p.relationshipGoal)
        ) {
          return false;
        }
        return true;
      });
    }
    return delay(results);
  },

  async getProfileById(id: string): Promise<PublicProfile | undefined> {
    return delay(DEMO_PROFILES.find((p) => p.id === id));
  },

  async getLikedYou(): Promise<PublicProfile[]> {
    return delay(DEMO_LIKED_YOU);
  },

  /* ---- matches & chat ---- */
  async getMatches(): Promise<MatchRecord[]> {
    return delay(DEMO_MATCHES);
  },

  async getMessages(matchId: string): Promise<Message[]> {
    return delay(DEMO_MESSAGES[matchId] ?? []);
  },

  /* ---- notifications ---- */
  async getNotifications(): Promise<AppNotification[]> {
    return delay(DEMO_NOTIFICATIONS);
  },

  /* ---- AI matchmaker ---- */
  async getAIConversation(): Promise<AIMessage[]> {
    return delay(DEMO_AI_MESSAGES);
  },

  async getAIRecommendations() {
    return delay(DEMO_AI_RECOMMENDATIONS);
  },

  /* ---- admin ---- */
  async getReports() {
    return delay(DEMO_REPORTS);
  },
};

export type Api = typeof api;
