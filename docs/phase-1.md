# Phase 1 — Delivery note

Phase 1 establishes the project foundation: a complete, responsive **UI/UX** for
the SWAP dating app (rendered against clearly-labelled demo data) plus the
**backend scaffolding** that later phases will fill in.

## What was built

- **Design system** — a Tailwind CSS v4 theme with brand tokens, typography,
  radii, elevation and motion, plus a reusable component library (buttons,
  inputs, cards, modals, tabs, toasts, states, etc.).
- **Responsive layouts** — an app shell with desktop sidebar navigation, a
  mobile bottom navigation bar, page headers and a top bar; layouts adapt from
  small phones up to desktop.
- **All frontend screens as UI** — discover/swipe deck, likes, matches, chat,
  AI Matchmaker, profile view/edit, onboarding, auth (login/register), settings
  (privacy/safety), premium and the admin area — all driven by **clearly-labelled
  demo data** (`DEMO_MODE` in `frontend/src/lib/mock-data.ts`).
- **Backend scaffolding** — a Node.js + Express + TypeScript app with validated
  environment config, logging, security/CORS/compression middleware, rate
  limiting, a standard error envelope, one router per API resource (all `501`
  stubs), Socket.IO init, and Gemini/preference-schema stubs. **No business
  logic is implemented yet.**

## Design tokens

| Token | Value |
| --- | --- |
| Primary | `#E52D4F` |
| Secondary | `#FFF0F2` |
| Background | `#FFFFFF` |
| Text | `#241B20` |
| Muted | `#777078` |

These live in `frontend/src/styles/globals.css` under `@theme` and are exposed
as Tailwind utilities (e.g. `bg-primary`, `text-muted`).

## Frontend file & folder map

```
frontend/
├── src/
│   ├── app/
│   │   ├── (app)/            # Authenticated app routes
│   │   │   ├── ai/                 # AI Matchmaker
│   │   │   ├── discover/           # Swipe / discover deck
│   │   │   ├── likes/              # Who liked you
│   │   │   ├── matches/            # Mutual matches
│   │   │   ├── messages/           # Match list + [matchId] thread
│   │   │   ├── notifications/
│   │   │   ├── premium/
│   │   │   ├── profile/            # Own profile, [id] view, edit
│   │   │   ├── search/
│   │   │   └── settings/           # Settings, privacy, safety (+ blocked)
│   │   ├── (auth)/           # Login, register, onboarding (+ photos)
│   │   ├── admin/            # Admin dashboard, users, reports, payments
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Landing page
│   ├── components/
│   │   ├── ai/               # ai-chat, preference-card, recommendation-card
│   │   ├── chat/             # chat-thread, match-list, message-bubble
│   │   ├── common/           # logo
│   │   ├── layout/           # app-shell, nav, page-header, top-bar
│   │   ├── profile/          # filter-sheet, photo-carousel, profile-card, swipe-deck
│   │   └── ui/               # Design-system primitives (button, input, modal, ...)
│   ├── hooks/                # use-media-query, use-mounted, use-swipe
│   ├── lib/                  # constants, mock-data, utils
│   ├── services/             # api.ts (demo-backed, mirrors the REST contract)
│   ├── styles/               # globals.css (design tokens)
│   └── types/                # Shared domain types
├── .env.example
├── next.config.mjs
├── postcss.config.mjs
├── package.json
└── tsconfig.json
```

## What is NOT done yet

All of the following are deliberately out of scope for Phase 1 and arrive in
**Phases 2–9**:

- No **Firebase authentication** (Phase 2).
- No **Gemini / AI Matchmaker calls** (Phase 3).
- No **database** — no PostgreSQL, no Prisma models (Phase 4).
- No **Socket.IO messaging** — realtime chat is not wired up (Phase 5).
- No **Cloudinary uploads** — photos are demo URLs only (Phase 6).
- No **real payments** — Razorpay/Stripe are not integrated (Phase 7).
- No **admin authentication** — admin screens are UI only (Phase 8).
- Backend routes return **`501 Not Implemented`** (except `/health`).

## How to run it

### Frontend

```bash
cd frontend
npm install
npm run dev
# open http://localhost:3000
```

### Backend (scaffolding only)

```bash
cd backend
npm install
copy .env.example .env   # fill in the required values
npm run dev              # http://localhost:4000
```
