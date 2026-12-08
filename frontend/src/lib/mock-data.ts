/* ==================================================================
   DEV-ONLY DEMO DATA
   ------------------
   This module is used exclusively to render the Phase 1 UI/UX with
   realistic content. It is NOT production data, does not represent
   real people, and will be replaced by the backend REST API in
   later phases. Demo mode is explicitly flagged via `DEMO_MODE`.
   ================================================================== */

import type {
  AdminMetric,
  AdminUserRow,
  AIMessage,
  AIRecommendation,
  AppNotification,
  CurrentUserProfile,
  Interest,
  MatchRecord,
  Message,
  PublicProfile,
  Report,
} from "@/types";
import { INTERESTS } from "./constants";

export const DEMO_MODE = true;

/** Build a deterministic demo portrait using the approved image endpoint. */
function demoPhoto(prompt: string, size = "portrait_4_3") {
  return `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt,
  )}&image_size=${size}`;
}

function pickInterests(...ids: string[]): Interest[] {
  return ids
    .map((id) => INTERESTS.find((i) => i.id === id))
    .filter((i): i is Interest => Boolean(i));
}

function photos(seed: string, prompts: string[]) {
  return prompts.map((prompt, index) => ({
    id: `${seed}-photo-${index + 1}`,
    url: demoPhoto(prompt),
    isPrimary: index === 0,
    position: index,
    moderationStatus: "approved" as const,
  }));
}

/* ------------------------------------------------------------------ */
/* Discoverable profiles                                               */
/* ------------------------------------------------------------------ */

export const DEMO_PROFILES: PublicProfile[] = [
  {
    id: "u_ava",
    firstName: "Ava",
    age: 26,
    gender: "woman",
    bio: "Product designer who plans trips around live music. Ask me about my playlist for long drives.",
    city: "Bengaluru",
    distanceLabel: "About 4 km away",
    photos: photos("ava", [
      "natural candid portrait of a smiling young woman with wavy dark hair, golden hour outdoor light, lifestyle photography, warm tones",
      "young woman laughing at a rooftop cafe, candid street style photography, soft daylight",
      "young woman hiking on a green trail, wide outdoor lifestyle shot, natural light",
    ]),
    interests: pickInterests("travel", "music", "live_music", "art", "coffee"),
    lifestyle: ["social", "creative", "active"],
    relationshipGoal: "long_term",
    verification: "verified",
    isOnline: true,
    lastActiveLabel: "Online now",
  },
  {
    id: "u_rohan",
    firstName: "Rohan",
    age: 29,
    gender: "man",
    bio: "Software engineer, weekend climber. I make a serious filter coffee and an unserious amount of puns.",
    city: "Bengaluru",
    distanceLabel: "About 7 km away",
    photos: photos("rohan", [
      "candid portrait of a smiling young man with short beard, city street background, natural daylight, lifestyle photography",
      "young man indoor climbing gym, action lifestyle photograph, cinematic lighting",
      "young man with a coffee cup at a work desk, warm soft light, candid",
    ]),
    interests: pickInterests("startups", "fitness", "hiking", "coffee", "gaming"),
    lifestyle: ["ambitious", "active", "foodie"],
    relationshipGoal: "long_term",
    verification: "verified",
    isOnline: false,
    lastActiveLabel: "Active 2h ago",
  },
  {
    id: "u_meera",
    firstName: "Meera",
    age: 24,
    gender: "woman",
    bio: "Illustrator and part-time baker. I will absolutely send you pictures of cats I meet.",
    city: "Bengaluru",
    distanceLabel: "About 11 km away",
    photos: photos("meera", [
      "candid portrait of a young woman with curly hair smiling, soft indoor light, lifestyle photography",
      "young woman painting in a bright studio, candid lifestyle photo",
      "young woman with a cat, cozy home setting, warm natural light",
    ]),
    interests: pickInterests("art", "cooking", "pets", "reading", "movies"),
    lifestyle: ["creative", "homebody", "pet_lover"],
    relationshipGoal: "open_to_everything",
    verification: "unverified",
    isOnline: true,
    lastActiveLabel: "Online now",
  },
  {
    id: "u_kabir",
    firstName: "Kabir",
    age: 31,
    gender: "man",
    bio: "Chef by trade, marathoner by hobby. I believe the best conversations happen over a shared plate.",
    city: "Bengaluru",
    distanceLabel: "About 9 km away",
    photos: photos("kabir", [
      "candid portrait of a confident man in his early thirties, warm restaurant background, natural light",
      "man plating food in a professional kitchen, candid lifestyle photograph",
      "man running outdoors at sunrise, athletic lifestyle photography",
    ]),
    interests: pickInterests("foodie", "fitness", "travel", "music"),
    lifestyle: ["foodie", "active", "social"],
    relationshipGoal: "long_term",
    verification: "verified",
    isOnline: false,
    lastActiveLabel: "Active 30m ago",
  },
  {
    id: "u_sofia",
    firstName: "Sofia",
    age: 27,
    gender: "woman",
    bio: "Marine biologist, terrible at karaoke, excellent at finding hidden beaches.",
    city: "Bengaluru",
    distanceLabel: "About 15 km away",
    photos: photos("sofia", [
      "candid portrait of a smiling young woman with sun-kissed hair, coastal background, natural light",
      "young woman snorkelling in clear blue water, lifestyle photograph",
      "young woman reading on a beach at sunset, warm tones",
    ]),
    interests: pickInterests("travel", "volunteering", "reading", "photography", "yoga"),
    lifestyle: ["active", "spiritual", "relaxed"],
    relationshipGoal: "short_term",
    verification: "verified",
    isOnline: true,
    lastActiveLabel: "Online now",
  },
  {
    id: "u_arjun",
    firstName: "Arjun",
    age: 28,
    gender: "man",
    bio: "Music producer chasing the perfect bassline. Dog dad to a very loud beagle.",
    city: "Bengaluru",
    distanceLabel: "About 6 km away",
    photos: photos("arjun", [
      "candid portrait of a young man with headphones around his neck, studio background, moody lighting",
      "man working in a music studio with mixing desk, cinematic photograph",
      "man walking a beagle in a park, candid lifestyle photo, daylight",
    ]),
    interests: pickInterests("music", "live_music", "pets", "gaming", "movies"),
    lifestyle: ["creative", "homebody", "pet_lover"],
    relationshipGoal: "casual",
    verification: "unverified",
    isOnline: false,
    lastActiveLabel: "Active 5h ago",
  },
  {
    id: "u_nisha",
    firstName: "Nisha",
    age: 25,
    gender: "woman",
    bio: "Data analyst, weekend dancer. Looking for someone who can keep up on the dance floor.",
    city: "Bengaluru",
    distanceLabel: "About 3 km away",
    photos: photos("nisha", [
      "candid portrait of a young woman with long dark hair smiling, city evening light",
      "young woman dancing at a studio, dynamic candid photograph",
      "young woman at a food market, candid lifestyle photo, warm light",
    ]),
    interests: pickInterests("dancing", "fitness", "foodie", "music", "travel"),
    lifestyle: ["social", "active", "foodie"],
    relationshipGoal: "long_term",
    verification: "verified",
    isOnline: true,
    lastActiveLabel: "Online now",
  },
  {
    id: "u_ishaan",
    firstName: "Ishaan",
    age: 30,
    gender: "man",
    bio: "Architect who sketches buildings and never finishes books. Let's argue about coffee.",
    city: "Bengaluru",
    distanceLabel: "About 18 km away",
    photos: photos("ishaan", [
      "candid portrait of a thoughtful man with glasses, architectural background, natural light",
      "man sketching in a notebook at a library, candid lifestyle photograph",
      "man cycling in a city, motion lifestyle photo, daylight",
    ]),
    interests: pickInterests("art", "reading", "cycling", "coffee", "board_games"),
    lifestyle: ["creative", "relaxed", "ambitious"],
    relationshipGoal: "long_term",
    verification: "verified",
    isOnline: false,
    lastActiveLabel: "Active 1h ago",
  },
  {
    id: "u_zoya",
    firstName: "Zoya",
    age: 23,
    gender: "woman",
    bio: "Film student with strong opinions about sequels. I collect vinyl and cheap postcards.",
    city: "Bengaluru",
    distanceLabel: "About 12 km away",
    photos: photos("zoya", [
      "candid portrait of a young woman with a warm smile, bookshop background, soft light",
      "young woman browsing vinyl records, candid lifestyle photograph",
      "young woman at an outdoor cinema, evening warm light",
    ]),
    interests: pickInterests("movies", "music", "reading", "photography", "coffee"),
    lifestyle: ["creative", "homebody", "social"],
    relationshipGoal: "friendship",
    verification: "pending",
    isOnline: true,
    lastActiveLabel: "Online now",
  },
  {
    id: "u_vikram",
    firstName: "Vikram",
    age: 33,
    gender: "man",
    bio: "Physiotherapist and amateur gardener. Big fan of slow mornings and long walks.",
    city: "Bengaluru",
    distanceLabel: "About 22 km away",
    photos: photos("vikram", [
      "candid portrait of a friendly man in his thirties, garden background, natural daylight",
      "man gardening on a balcony, candid lifestyle photo, warm light",
      "man walking on a tree-lined path, natural outdoor photography",
    ]),
    interests: pickInterests("yoga", "hiking", "volunteering", "cooking", "pets"),
    lifestyle: ["relaxed", "health_focused", "spiritual"],
    relationshipGoal: "long_term",
    verification: "verified",
    isOnline: false,
    lastActiveLabel: "Active 4h ago",
  },
];

/* ------------------------------------------------------------------ */
/* Current (signed-in) user — demo persona                              */
/* ------------------------------------------------------------------ */

export const DEMO_CURRENT_USER: CurrentUserProfile = {
  id: "me",
  firstName: "Aditi",
  age: 27,
  gender: "woman",
  bio: "Product manager, occasional runner, permanent seeker of the best dumplings in the city.",
  city: "Bengaluru",
  distanceLabel: "Your area",
  photos: photos("aditi", [
    "candid portrait of a friendly young woman smiling, soft natural light, lifestyle photography",
    "young woman jogging in a park at sunrise, candid lifestyle photo",
  ]),
  interests: pickInterests("travel", "music", "fitness", "foodie", "coffee"),
  lifestyle: ["active", "social", "foodie"],
  relationshipGoal: "long_term",
  verification: "verified",
  isOnline: true,
  lastActiveLabel: "Online now",
  email: "aditi.demo@example.com",
  phoneMasked: "+91 ••••• •4321",
  dateOfBirth: "1998-06-14",
  ageVerified: true,
  preferredMatchGenders: ["man"],
  preferredAgeMin: 24,
  preferredAgeMax: 33,
  maxDistanceKm: 25,
  profileVisibility: "public",
  showOnlineStatus: true,
  allowMessagesFromMatchesOnly: true,
  createdAt: "2026-01-08T09:20:00.000Z",
};

/* ------------------------------------------------------------------ */
/* Likes / matches / chats                                            */
/* ------------------------------------------------------------------ */

export const DEMO_LIKED_YOU: PublicProfile[] = [
  DEMO_PROFILES[1],
  DEMO_PROFILES[3],
  DEMO_PROFILES[7],
];

export const DEMO_MATCHES: MatchRecord[] = [
  {
    id: "m_ava",
    matchedAt: "2026-12-07T18:40:00.000Z",
    profile: DEMO_PROFILES[0],
    lastMessagePreview: "Okay but you have to bring the playlist.",
    lastMessageAt: "2026-12-08T09:12:00.000Z",
    unreadCount: 2,
    isNewMatch: true,
  },
  {
    id: "m_kabir",
    matchedAt: "2026-12-06T11:05:00.000Z",
    profile: DEMO_PROFILES[3],
    lastMessagePreview: "I'll send you the recipe tonight.",
    lastMessageAt: "2026-12-07T20:30:00.000Z",
    unreadCount: 0,
    isNewMatch: false,
  },
  {
    id: "m_nisha",
    matchedAt: "2026-12-05T15:20:00.000Z",
    profile: DEMO_PROFILES[6],
    lastMessagePreview: "That class was brutal in the best way.",
    lastMessageAt: "2026-12-06T08:05:00.000Z",
    unreadCount: 1,
    isNewMatch: false,
  },
];

export const DEMO_MESSAGES: Record<string, Message[]> = {
  m_ava: [
    msg("m_ava", "u_ava", "Hey! Your dumpling quest sounds like a serious commitment.", "2026-12-07T18:45:00.000Z"),
    msg("m_ava", "me", "It is. I have a spreadsheet. I'm not proud but I'm not sorry either.", "2026-12-07T18:47:00.000Z"),
    msg("m_ava", "u_ava", "A spreadsheet is a green flag actually. Which place won?", "2026-12-08T09:10:00.000Z"),
    msg("m_ava", "u_ava", "Okay but you have to bring the playlist.", "2026-12-08T09:12:00.000Z"),
  ],
  m_kabir: [
    msg("m_kabir", "me", "So what's the one dish you'd cook to impress someone?", "2026-12-06T12:00:00.000Z"),
    msg("m_kabir", "u_kabir", "Something simple but perfect. Lemon-butter pasta, fresh herbs.", "2026-12-06T12:20:00.000Z"),
    msg("m_kabir", "u_kabir", "I'll send you the recipe tonight.", "2026-12-07T20:30:00.000Z"),
  ],
  m_nisha: [
    msg("m_nisha", "u_nisha", "Did you survive the dance class?", "2026-12-06T08:02:00.000Z"),
    msg("m_nisha", "u_nisha", "That class was brutal in the best way.", "2026-12-06T08:05:00.000Z"),
  ],
};

function msg(matchId: string, senderId: string, body: string, createdAt: string): Message {
  return {
    id: `${matchId}-${createdAt}`,
    matchId,
    senderId,
    body,
    createdAt,
    status: "read",
  };
}

/* ------------------------------------------------------------------ */
/* Notifications                                                      */
/* ------------------------------------------------------------------ */

export const DEMO_NOTIFICATIONS: AppNotification[] = [
  {
    id: "n1",
    type: "match",
    title: "It's a match!",
    body: "You and Ava liked each other.",
    createdAt: "2026-12-07T18:40:00.000Z",
    isRead: false,
    actor: { id: "u_ava", firstName: "Ava", photoUrl: DEMO_PROFILES[0].photos[0].url },
    href: "/matches",
  },
  {
    id: "n2",
    type: "message",
    title: "New message from Ava",
    body: "Okay but you have to bring the playlist.",
    createdAt: "2026-12-08T09:12:00.000Z",
    isRead: false,
    actor: { id: "u_ava", firstName: "Ava", photoUrl: DEMO_PROFILES[0].photos[0].url },
    href: "/messages/m_ava",
  },
  {
    id: "n3",
    type: "like",
    title: "Someone liked you",
    body: "A person matching your preferences liked your profile.",
    createdAt: "2026-12-08T07:30:00.000Z",
    isRead: false,
    href: "/likes",
  },
  {
    id: "n4",
    type: "verification",
    title: "Profile verified",
    body: "Your photo verification was approved. Your badge is now visible.",
    createdAt: "2026-12-04T10:00:00.000Z",
    isRead: true,
    href: "/profile",
  },
  {
    id: "n5",
    type: "subscription",
    title: "Premium is available",
    body: "See who liked you and unlock advanced filters.",
    createdAt: "2026-12-02T09:00:00.000Z",
    isRead: true,
    href: "/premium",
  },
];

/* ------------------------------------------------------------------ */
/* AI Matchmaker sample conversation                                  */
/* ------------------------------------------------------------------ */

export const DEMO_AI_MESSAGES: AIMessage[] = [
  {
    id: "ai1",
    role: "assistant",
    content:
      "Hi Aditi — I'm your SWAP AI Matchmaker. Tell me who you'd like to meet in your own words, and I'll translate it into search filters for you to confirm.",
    createdAt: "2026-12-08T09:00:00.000Z",
  },
  {
    id: "ai2",
    role: "user",
    content:
      "I want to meet someone between 26 and 32 who loves travelling, music and fitness and lives near me.",
    createdAt: "2026-12-08T09:01:00.000Z",
  },
  {
    id: "ai3",
    role: "assistant",
    content:
      "That's interesting! I can help you find people who share those interests. Let me understand your preferences — here's what I picked up. Please review before I search.",
    createdAt: "2026-12-08T09:01:05.000Z",
    proposedPreferences: {
      ageMin: 26,
      ageMax: 32,
      interests: ["Travelling", "Music", "Fitness"],
      maxDistanceKm: 25,
      relationshipGoals: ["long_term"],
      lifestyle: ["active"],
      notes: "Interests are treated as a soft preference, not a hard filter.",
      confidence: 0.86,
    },
  },
];

export const DEMO_AI_RECOMMENDATIONS: AIRecommendation[] = [
  {
    profile: DEMO_PROFILES[1],
    score: 0.88,
    breakdown: {
      sharedInterests: ["Fitness", "Coffee", "Travelling"],
      goalAlignment: "You both selected long-term relationships.",
      lifestyleAlignment: "You both lead active, ambitious lifestyles.",
      ageNote: "29 is inside your preferred range of 26–32.",
      distanceNote: "Estimated at about 7 km — within your 25 km radius.",
    },
    reason:
      "Rohan matches your age range and shares three of your interests. Your stated relationship goals and lifestyle preferences are closely aligned.",
    conversationStarters: [
      "What's the best trail you've climbed recently?",
      "Filter coffee or third-wave espresso — where do you stand?",
    ],
  },
  {
    profile: DEMO_PROFILES[0],
    score: 0.81,
    breakdown: {
      sharedInterests: ["Travelling", "Music", "Coffee"],
      goalAlignment: "You both selected long-term relationships.",
      lifestyleAlignment: "Shared social and creative lifestyle tags.",
      ageNote: "26 is inside your preferred range of 26–32.",
      distanceNote: "Estimated at about 4 km — within your 25 km radius.",
    },
    reason:
      "Ava is close to you and shares your love of travel and live music, with a matching relationship goal.",
    conversationStarters: [
      "What's the best concert you've been to?",
      "If you could fly anywhere tomorrow, where would you go?",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Reports & admin                                                    */
/* ------------------------------------------------------------------ */

export const DEMO_REPORTS: Report[] = [
  {
    id: "r1",
    reportedUserId: "u_unknown_1",
    reason: "fake_profile",
    details: "Reverse image search shows stock photos.",
    status: "open",
    createdAt: "2026-12-08T06:15:00.000Z",
  },
  {
    id: "r2",
    reportedUserId: "u_unknown_2",
    reason: "spam_scam",
    details: "Asked to move to another app and share payment details.",
    status: "reviewing",
    createdAt: "2026-12-07T21:40:00.000Z",
  },
  {
    id: "r3",
    reportedUserId: "u_unknown_3",
    reason: "harassment",
    status: "resolved",
    createdAt: "2026-12-06T14:05:00.000Z",
  },
];

export const DEMO_ADMIN_METRICS: AdminMetric[] = [
  { label: "Total users", value: "12,480", deltaLabel: "+3.2% this week", trend: "up" },
  { label: "Daily active", value: "4,910", deltaLabel: "+1.1% this week", trend: "up" },
  { label: "Matches today", value: "862", deltaLabel: "-0.4% this week", trend: "down" },
  { label: "Open reports", value: "37", deltaLabel: "+6 today", trend: "up" },
];

export const DEMO_ADMIN_USERS: AdminUserRow[] = [
  { id: "a1", firstName: "Ava", email: "ava.demo@example.com", gender: "woman", age: 26, verification: "verified", status: "active", joinedAt: "2026-11-02T10:00:00.000Z", reportCount: 0 },
  { id: "a2", firstName: "Rohan", email: "rohan.demo@example.com", gender: "man", age: 29, verification: "verified", status: "active", joinedAt: "2026-11-04T10:00:00.000Z", reportCount: 0 },
  { id: "a3", firstName: "Zoya", email: "zoya.demo@example.com", gender: "woman", age: 23, verification: "pending", status: "active", joinedAt: "2026-11-19T10:00:00.000Z", reportCount: 1 },
  { id: "a4", firstName: "Unknown", email: "flagged.demo@example.com", gender: "man", age: 34, verification: "rejected", status: "suspended", joinedAt: "2026-11-25T10:00:00.000Z", reportCount: 4 },
];
