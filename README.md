# SWAP — Find Your Kind of Connection

SWAP is a dating application that blends a familiar **Tinder-style swiping** experience with an **AI Matchmaker**: instead of endlessly filtering, users can have a conversation with an AI that understands what they are looking for, proposes preferences, and returns explainable, compatibility-scored recommendations. Matches are always mutual, safety is built in from the start, and no exact location is ever shared.

## Status

- **Phase 1 — Project setup + complete responsive UI/UX is implemented.** The frontend renders every screen with clearly-labelled **demo data**, and the backend is **scaffolding only** (routes respond `501 Not Implemented`).
- **Later phases are pending** — see the [Phase roadmap](#phase-roadmap). No authentication, database, AI calls, realtime messaging, uploads or real payments are wired up yet.

## Tech stack

| Area | Technology |
| --- | --- |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL + Prisma |
| Auth | Firebase Auth |
| AI | Google Gemini via `@google/genai` |
| Realtime | Socket.IO |
| Media | Cloudinary |
| Payments | Razorpay + Stripe |

## Project structure

```
swap/
├── frontend/                 # Next.js 16 App Router app (Phase 1 UI/UX)
│   └── src/
│       ├── app/              # Routes: (app), (auth), admin
│       ├── components/       # UI + feature components (ui, profile, chat, ai, layout)
│       ├── hooks/            # Reusable React hooks
│       ├── lib/              # Constants, demo data, utils
│       ├── services/         # API layer (demo-backed in Phase 1)
│       ├── styles/           # globals.css + design tokens
│       └── types/            # Shared domain types
├── backend/                  # Express + TypeScript API (Phase 1 scaffolding)
│   └── src/
│       ├── ai/               # Gemini client + preference schema (stubs)
│       ├── config/           # env validation
│       ├── controllers/      # (empty — Phase 2+)
│       ├── middleware/       # auth, rate limiting, error handling
│       ├── prisma/           # (empty — Phase 4)
│       ├── routes/           # One router per resource (501 stubs)
│       ├── services/         # (empty — Phase 2+)
│       ├── sockets/          # Socket.IO init (stub)
│       ├── utils/            # logger
│       ├── validators/       # (empty — Phase 2+)
│       ├── app.ts            # Express app
│       └── server.ts         # HTTP + Socket.IO entrypoint
├── docs/
│   ├── api.md                # Planned REST contract
│   └── phase-1.md            # Phase 1 delivery note
└── README.md
```

## Getting started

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
copy .env.example .env   # then fill in the required values
npm run dev
```

> The backend is **Phase 1 scaffolding**. All routes return `501 Not Implemented` except `/health`. Running `npm run dev` starts the server on `http://localhost:4000`; environment validation requires the variables listed below to be present.

## Environment variables

Environment files (`.env`, `.env.local`, …) are **git-ignored** and must never be committed.

**Backend** — see `backend/.env.example`:

`NODE_ENV`, `PORT`, `CORS_ORIGIN`, `DATABASE_URL`, `JWT_SECRET`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `OPENAI_API_KEY`, `OPENAI_MODEL`, `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `ADMIN_EMAILS`.

**Frontend** — see `frontend/.env.example`:

`NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID`, `NEXT_PUBLIC_SOCKET_URL`.

> **Secrets never go in the frontend.** Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser; all other keys (Gemini, Firebase Admin, Cloudinary, Razorpay, Stripe, JWT) live server-side only.

## Phase roadmap

1. **Phase 1** — Project setup + complete responsive UI/UX _(done)_
2. **Phase 2** — Authentication & sessions (Firebase Auth + Firebase Admin)
3. **Phase 3** — AI Matchmaker (Google Gemini via `@google/genai`)
4. **Phase 4** — Database, profiles & matching (PostgreSQL + Prisma)
5. **Phase 5** — Realtime messaging (Socket.IO)
6. **Phase 6** — Media uploads & moderation (Cloudinary)
7. **Phase 7** — Payments & subscriptions (Razorpay + Stripe)
8. **Phase 8** — Safety: reporting, blocking, moderation & admin
9. **Phase 9** — Testing, security hardening & deployment

## Safety & privacy principles

- **18+ only**, enforced with real age assurance — never a self-declared checkbox.
- **Mutual consent for matches** — a match requires two likes; there is no unilateral matching.
- **No automatic likes** — the app never likes or messages on a user's behalf.
- **Exact locations are never shared** — only a coarse distance/area label is ever shown.
- **Report, block & moderation** tools are available to every user.
- **Server-side payment verification** — payment status is only ever confirmed by the provider webhook.

## Disclaimer

This is a **development build**. All content shown in Phase 1 is **clearly-labelled demo data** and does not represent real people. The project must **not** be claimed production-ready before it has undergone security testing, privacy review and the remaining phases above.
