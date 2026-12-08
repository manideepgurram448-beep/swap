import type {
  Gender,
  Interest,
  LifestyleTag,
  RelationshipGoal,
  ReportReason,
  SubscriptionPlan,
} from "@/types";

/* ------------------------------------------------------------------
   Navigation (spec §16)
   ------------------------------------------------------------------ */

export interface NavItem {
  label: string;
  href: string;
  /** lucide-react icon name key resolved in the layout component. */
  icon:
    | "flame"
    | "sparkles"
    | "heart"
    | "message-circle"
    | "user"
    | "crown"
    | "bell";
}

export const DESKTOP_NAV: NavItem[] = [
  { label: "Discover", href: "/discover", icon: "flame" },
  { label: "AI Matchmaker", href: "/ai", icon: "sparkles" },
  { label: "Matches", href: "/matches", icon: "heart" },
  { label: "Messages", href: "/messages", icon: "message-circle" },
  { label: "Profile", href: "/profile", icon: "user" },
  { label: "Premium", href: "/premium", icon: "crown" },
];

export const MOBILE_NAV: NavItem[] = [
  { label: "Discover", href: "/discover", icon: "flame" },
  { label: "AI", href: "/ai", icon: "sparkles" },
  { label: "Likes", href: "/likes", icon: "heart" },
  { label: "Chat", href: "/messages", icon: "message-circle" },
  { label: "Profile", href: "/profile", icon: "user" },
];

/* ------------------------------------------------------------------
   Onboarding steps (spec §16.2 / §16.5 / §16.6)
   ------------------------------------------------------------------ */

export const ONBOARDING_STEPS = [
  { id: "basics", title: "About you", description: "Name, date of birth and gender" },
  { id: "photos", title: "Your photos", description: "Add at least two photos" },
  { id: "about", title: "Your story", description: "A short bio and your interests" },
  { id: "preferences", title: "Your preferences", description: "Who you would like to meet" },
  { id: "verify", title: "Age assurance", description: "Confirm you are 18 or older" },
] as const;

/* ------------------------------------------------------------------
   Taxonomy
   ------------------------------------------------------------------ */

export const INTERESTS: Interest[] = [
  { id: "travel", label: "Travelling", emoji: "✈️" },
  { id: "music", label: "Music", emoji: "🎧" },
  { id: "fitness", label: "Fitness", emoji: "🏋️" },
  { id: "coffee", label: "Coffee", emoji: "☕" },
  { id: "cooking", label: "Cooking", emoji: "🍳" },
  { id: "reading", label: "Reading", emoji: "📚" },
  { id: "movies", label: "Movies & TV", emoji: "🎬" },
  { id: "art", label: "Art & Design", emoji: "🎨" },
  { id: "photography", label: "Photography", emoji: "📷" },
  { id: "hiking", label: "Hiking", emoji: "🥾" },
  { id: "yoga", label: "Yoga", emoji: "🧘" },
  { id: "dancing", label: "Dancing", emoji: "💃" },
  { id: "gaming", label: "Gaming", emoji: "🎮" },
  { id: "pets", label: "Pets", emoji: "🐾" },
  { id: "volunteering", label: "Volunteering", emoji: "🤝" },
  { id: "startups", label: "Startups", emoji: "🚀" },
  { id: "foodie", label: "Food & Dining", emoji: "🍜" },
  { id: "live_music", label: "Live Music", emoji: "🎤" },
  { id: "cycling", label: "Cycling", emoji: "🚴" },
  { id: "board_games", label: "Board Games", emoji: "🎲" },
];

export const RELATIONSHIP_GOALS: { value: RelationshipGoal; label: string }[] = [
  { value: "long_term", label: "Long-term relationship" },
  { value: "short_term", label: "Short-term, open to more" },
  { value: "friendship", label: "New friendships" },
  { value: "casual", label: "Casual dating" },
  { value: "open_to_everything", label: "Open to everything" },
];

export const LIFESTYLE_TAGS: { value: LifestyleTag; label: string; emoji: string }[] = [
  { value: "active", label: "Active lifestyle", emoji: "🏃" },
  { value: "relaxed", label: "Relaxed", emoji: "🌿" },
  { value: "social", label: "Social butterfly", emoji: "🎉" },
  { value: "homebody", label: "Homebody", emoji: "🏡" },
  { value: "health_focused", label: "Health focused", emoji: "🥗" },
  { value: "foodie", label: "Foodie", emoji: "🍽️" },
  { value: "creative", label: "Creative", emoji: "🎭" },
  { value: "ambitious", label: "Ambitious", emoji: "📈" },
  { value: "spiritual", label: "Spiritual", emoji: "🕊️" },
  { value: "pet_lover", label: "Pet lover", emoji: "🐶" },
];

export const GENDERS: { value: Gender; label: string }[] = [
  { value: "woman", label: "Woman" },
  { value: "man", label: "Man" },
  { value: "non_binary", label: "Non-binary" },
  { value: "other", label: "Prefer to self-describe" },
];

export const REPORT_REASONS: { value: ReportReason; label: string; description: string }[] = [
  { value: "fake_profile", label: "Fake profile", description: "Impersonation or catfishing" },
  { value: "inappropriate_photos", label: "Inappropriate photos", description: "Nudity or graphic content" },
  { value: "harassment", label: "Harassment", description: "Abusive or threatening behaviour" },
  { value: "spam_scam", label: "Spam or scam", description: "Soliciting, phishing or fraud" },
  { value: "underage", label: "Appears underage", description: "Suspected user under 18" },
  { value: "hate_speech", label: "Hate speech", description: "Discrimination or slurs" },
  { value: "other", label: "Something else", description: "Anything not listed above" },
];

/* ------------------------------------------------------------------
   Premium plans (spec §11) — prices are placeholders for Phase 7.
   ------------------------------------------------------------------ */

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    tier: "free",
    name: "Free",
    tagline: "Get started and find your first connection.",
    monthlyPriceInr: 0,
    monthlyPriceUsd: 0,
    ctaLabel: "Current plan",
    features: [
      { label: "Create a full profile", included: true },
      { label: "Up to 25 likes per day", included: true },
      { label: "Discover & basic filters", included: true },
      { label: "Mutual matches", included: true },
      { label: "Messaging with matches", included: true },
      { label: "See who liked you", included: false },
      { label: "Undo a pass", included: false },
      { label: "Advanced AI Matchmaker", included: false },
    ],
  },
  {
    tier: "premium",
    name: "Premium",
    tagline: "More reach, more insight, more control.",
    monthlyPriceInr: 799,
    monthlyPriceUsd: 9.99,
    ctaLabel: "Upgrade to Premium",
    features: [
      { label: "Unlimited likes (fair-use limits apply)", included: true },
      { label: "Advanced filters", included: true, highlight: true },
      { label: "See who liked you", included: true, highlight: true },
      { label: "Undo previous passes", included: true, highlight: true },
      { label: "Priority discovery", included: true },
      { label: "Extended AI Matchmaker", included: true, highlight: true },
    ],
  },
];
