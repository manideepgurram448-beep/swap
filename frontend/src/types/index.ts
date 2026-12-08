/**
 * SWAP — shared domain types.
 * These mirror the PostgreSQL schema that will be introduced in Phase 4
 * (Prisma models) so the frontend and backend stay in sync.
 */

export type Gender = "woman" | "man" | "non_binary" | "other";

export type RelationshipGoal =
  | "long_term"
  | "short_term"
  | "friendship"
  | "casual"
  | "open_to_everything";

export type LifestyleTag =
  | "active"
  | "relaxed"
  | "social"
  | "homebody"
  | "health_focused"
  | "foodie"
  | "creative"
  | "ambitious"
  | "spiritual"
  | "pet_lover";

export type VerificationStatus = "unverified" | "pending" | "verified" | "rejected";

export interface Interest {
  id: string;
  label: string;
  emoji: string;
}

export interface ProfilePhoto {
  id: string;
  url: string;
  isPrimary: boolean;
  position: number;
  moderationStatus: "approved" | "pending" | "rejected";
}

/** What other users are allowed to see (never exact location). */
export interface PublicProfile {
  id: string;
  firstName: string;
  age: number;
  gender: Gender;
  bio: string;
  city: string;
  /** Coarse distance / area label — never precise coordinates. */
  distanceLabel: string;
  photos: ProfilePhoto[];
  interests: Interest[];
  lifestyle: LifestyleTag[];
  relationshipGoal: RelationshipGoal;
  verification: VerificationStatus;
  isOnline: boolean;
  lastActiveLabel: string;
}

export interface CurrentUserProfile extends PublicProfile {
  email: string;
  phoneMasked?: string;
  dateOfBirth: string;
  ageVerified: boolean;
  preferredMatchGenders: Gender[];
  preferredAgeMin: number;
  preferredAgeMax: number;
  maxDistanceKm: number;
  profileVisibility: "public" | "hidden";
  showOnlineStatus: boolean;
  allowMessagesFromMatchesOnly: boolean;
  createdAt: string;
}

export interface Like {
  id: string;
  fromUserId: string;
  toUserId: string;
  createdAt: string;
}

export interface Pass {
  id: string;
  fromUserId: string;
  toUserId: string;
  createdAt: string;
}

export interface MatchRecord {
  id: string;
  matchedAt: string;
  profile: PublicProfile;
  lastMessagePreview?: string;
  lastMessageAt?: string;
  unreadCount: number;
  isNewMatch: boolean;
}

export interface Message {
  id: string;
  matchId: string;
  senderId: string;
  body: string;
  createdAt: string;
  status: "sending" | "sent" | "read";
}

export type NotificationType =
  | "like"
  | "match"
  | "message"
  | "verification"
  | "subscription"
  | "safety";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  createdAt: string;
  isRead: boolean;
  actor?: { id: string; firstName: string; photoUrl?: string };
  href?: string;
}

export type PlanTier = "free" | "premium";

export interface PlanFeature {
  label: string;
  included: boolean;
  highlight?: boolean;
}

export interface SubscriptionPlan {
  tier: PlanTier;
  name: string;
  tagline: string;
  monthlyPriceInr: number;
  monthlyPriceUsd: number;
  features: PlanFeature[];
  ctaLabel: string;
}

export type PaymentStatus = "created" | "succeeded" | "failed" | "refunded";

export interface PaymentRecord {
  id: string;
  provider: "razorpay" | "stripe";
  amountLabel: string;
  status: PaymentStatus;
  createdAt: string;
  invoiceUrl?: string;
}

export type ReportReason =
  | "fake_profile"
  | "inappropriate_photos"
  | "harassment"
  | "spam_scam"
  | "underage"
  | "hate_speech"
  | "other";

export interface Report {
  id: string;
  reportedUserId: string;
  reason: ReportReason;
  details?: string;
  status: "open" | "reviewing" | "resolved" | "dismissed";
  createdAt: string;
}

export interface BlockedUser {
  id: string;
  userId: string;
  firstName: string;
  photoUrl?: string;
  blockedAt: string;
}

/** ---------------- AI Matchmaker ---------------- */

export interface ExtractedPreferences {
  ageMin?: number;
  ageMax?: number;
  interests: string[];
  maxDistanceKm?: number;
  relationshipGoals: RelationshipGoal[];
  lifestyle: LifestyleTag[];
  notes?: string;
  /** Overall confidence reported by the extraction service (0–1). */
  confidence: number;
}

export interface CompatibilityBreakdown {
  sharedInterests: string[];
  goalAlignment: string;
  lifestyleAlignment: string;
  ageNote: string;
  distanceNote: string;
}

export interface AIRecommendation {
  profile: PublicProfile;
  /** Transparent, explainable score — not presented as scientific certainty. */
  score: number;
  breakdown: CompatibilityBreakdown;
  reason: string;
  conversationStarters: string[];
}

export interface AIMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  /** Present when the assistant has proposed preferences to confirm. */
  proposedPreferences?: ExtractedPreferences;
  recommendations?: AIRecommendation[];
}

/** ---------------- Admin ---------------- */

export interface AdminUserRow {
  id: string;
  firstName: string;
  email: string;
  gender: Gender;
  age: number;
  verification: VerificationStatus;
  status: "active" | "suspended" | "deleted";
  joinedAt: string;
  reportCount: number;
}

export interface AdminMetric {
  label: string;
  value: string;
  deltaLabel: string;
  trend: "up" | "down" | "flat";
}
