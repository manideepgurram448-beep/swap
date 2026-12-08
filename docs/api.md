# SWAP REST API (planned)

This document is the **agreed contract** between the frontend and the backend. It
describes the endpoints the backend will expose under the `/api` prefix.

> **Phase 1 status:** the routes exist as **`501 Not Implemented` stubs**. The
> request/response bodies below describe the intended behaviour and are the
> target for the later phases noted per section. Only `GET /api/health` returns
> real data today.

Base URL (development): `http://localhost:4000`.

## Endpoint overview

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| GET | `/api/health` | public | Liveness probe (implemented in Phase 1). |
| POST | `/api/face/verify` | public | Verify a live face frame for the app lock (implemented). |
| POST | `/api/auth/verify` | public | Exchange a Firebase ID token for a session. |
| GET | `/api/profiles/me` | Firebase ID token | Current user's full profile. |
| PUT | `/api/profiles/me` | Firebase ID token | Update the current user's profile. |
| GET | `/api/profiles/discover` | Firebase ID token | Discoverable profiles matching filters. |
| POST | `/api/likes` | Firebase ID token | Create a like. |
| POST | `/api/passes` | Firebase ID token | Create a pass. |
| GET | `/api/matches` | Firebase ID token | List the current user's mutual matches. |
| GET | `/api/messages/:matchId` | Firebase ID token | Message history for a match. |
| POST | `/api/messages/:matchId` | Firebase ID token | Send a message to a match. |
| POST | `/api/ai/matchmaker` | Firebase ID token | Conversational preference-gathering chat. |
| POST | `/api/ai/preferences/confirm` | Firebase ID token | Persist confirmed preferences. |
| GET | `/api/ai/recommendations` | Firebase ID token | Explainable AI recommendations. |
| POST | `/api/users/:id/block` | Firebase ID token | Block another user. |
| POST | `/api/reports` | Firebase ID token | File a report against a user. |
| POST | `/api/payments/create` | Firebase ID token | Create a payment / subscription order. |
| POST | `/api/payments/webhook` | provider signature | Provider callback (source of truth). |
| GET | `/api/admin/overview` | admin role | Platform metrics dashboard. |
| GET | `/api/admin/users` | admin role | User management list. |
| GET | `/api/admin/reports` | admin role | Moderation report queue. |

Auth levels:

- **public** — no authentication required.
- **Firebase ID token** — `Authorization: Bearer <Firebase ID token>`.
- **admin role** — a valid Firebase ID token whose email is in `ADMIN_EMAILS`.
- **provider signature** — verified via the payment provider's webhook signature.

---

## App security

### `POST /api/face/verify`

Verifies a live face frame captured by the app lock. The frame is sent to the
server, which runs an AI vision check and returns the verdict. The frontend
treats a frame as verified when a face is detected, the frame is judged live,
and confidence meets the threshold (0.6). _(implemented — runs on OpenAI
(`OPENAI_API_KEY`) when set, otherwise on Google Gemini (`GEMINI_API_KEY`);
with neither configured it returns `503 FACE_UNLOCK_NOT_CONFIGURED`.)_

**Auth:** public

```json
// Request
{ "image": "<base64 or data URL JPEG/PNG/WEBP frame>", "mimeType": "image/jpeg" }

// Response 200
{ "verified": true, "faceDetected": true, "live": true, "confidence": 0.86,
  "reason": "A single live face is clearly visible." }
```

---

## Authentication

### `POST /api/auth/verify`

Verifies a Firebase ID token and returns the app session. _(Phase 2)_

**Auth:** public

```json
// Request
{ "idToken": "<firebase-id-token>" }

// Response 200
{ "user": { "uid": "abc123", "email": "user@example.com", "isAdmin": false } }
```

---

## Profiles

### `GET /api/profiles/me`

Returns the authenticated user's full profile. _(Phase 4)_

**Auth:** Firebase ID token

```json
// Response 200
{ "profile": { "id": "u_1", "firstName": "Ava", "age": 27, "city": "Berlin" } }
```

### `PUT /api/profiles/me`

Updates the authenticated user's profile (partial update). _(Phase 4)_

**Auth:** Firebase ID token

```json
// Request
{ "bio": "Coffee, climbing and good books.", "interests": ["coffee", "hiking"] }

// Response 200
{ "profile": { "id": "u_1", "bio": "Coffee, climbing and good books." } }
```

### `GET /api/profiles/discover`

Returns discoverable profiles filtered by the query parameters
(`ageMin`, `ageMax`, `maxDistanceKm`, `interests`, `relationshipGoals`). _(Phase 4)_

**Auth:** Firebase ID token

```json
// Response 200
{ "profiles": [ { "id": "u_2", "firstName": "Noah", "distanceLabel": "about 5 km away" } ] }
```

---

## Likes & passes

### `POST /api/likes`

Creates a like from the current user to another user. A like that is returned
creates a **mutual match** — there is no unilateral matching. _(Phase 4)_

**Auth:** Firebase ID token

```json
// Request
{ "toUserId": "u_2" }

// Response 201
{ "like": { "id": "l_1", "fromUserId": "u_1", "toUserId": "u_2" }, "match": null }
```

### `POST /api/passes`

Records a pass. _(Phase 4)_

**Auth:** Firebase ID token

```json
// Request
{ "toUserId": "u_3" }

// Response 201
{ "pass": { "id": "p_1", "fromUserId": "u_1", "toUserId": "u_3" } }
```

---

## Matches

### `GET /api/matches`

Lists the current user's mutual matches. _(Phase 4)_

**Auth:** Firebase ID token

```json
// Response 200
{ "matches": [ { "id": "m_1", "matchedAt": "2026-01-04T10:00:00Z", "unreadCount": 0 } ] }
```

---

## Chat

### `GET /api/messages/:matchId`

Returns message history for a match the user is part of. _(Phase 5)_

**Auth:** Firebase ID token

```json
// Response 200
{ "messages": [ { "id": "msg_1", "senderId": "u_1", "body": "Hi!", "status": "read" } ] }
```

### `POST /api/messages/:matchId`

Sends a message to a match. _(Phase 5)_

**Auth:** Firebase ID token

```json
// Request
{ "body": "Hello there" }

// Response 201
{ "message": { "id": "msg_2", "body": "Hello there", "status": "sent" } }
```

---

## AI Matchmaker

### `POST /api/ai/matchmaker`

Sends a message to the AI Matchmaker and returns the assistant's reply, which
may propose preferences to confirm. _(Phase 3)_

**Auth:** Firebase ID token

```json
// Request
{ "message": "I'd like someone active who enjoys hiking" }

// Response 200
{ "reply": "Got it — how about ages 25–35 and within 20 km?",
  "proposedPreferences": { "ageMin": 25, "ageMax": 35, "maxDistanceKm": 20,
    "interests": ["hiking"], "relationshipGoals": [], "lifestyle": ["active"],
    "confidence": 0.72 } }
```

### `POST /api/ai/preferences/confirm`

Persists the preferences the user confirmed. Body matches the
`ExtractedPreferences` schema (see `backend/src/ai/preference-schema.ts`). _(Phase 3)_

**Auth:** Firebase ID token

```json
// Request
{ "ageMin": 25, "ageMax": 35, "interests": ["hiking"], "relationshipGoals": ["long_term"],
  "lifestyle": ["active"], "confidence": 0.9 }

// Response 200
{ "ok": true }
```

### `GET /api/ai/recommendations`

Returns explainable, compatibility-scored recommendations. _(Phase 3)_

**Auth:** Firebase ID token

```json
// Response 200
{ "recommendations": [ { "profile": { "id": "u_4" }, "score": 0.83,
  "reason": "You both love hiking and want the same kind of relationship." } ] }
```

---

## Safety

### `POST /api/users/:id/block`

Blocks a user; blocked users can no longer see or contact the caller. _(Phase 8)_

**Auth:** Firebase ID token

```json
// Response 200
{ "ok": true }
```

### `POST /api/reports`

Files a report against a user. _(Phase 8)_

**Auth:** Firebase ID token

```json
// Request
{ "reportedUserId": "u_5", "reason": "harassment", "details": "Optional context" }

// Response 201
{ "report": { "id": "r_1", "status": "open" } }
```

---

## Payments

### `POST /api/payments/create`

Creates a payment / subscription order with the chosen provider. _(Phase 7)_

**Auth:** Firebase ID token

```json
// Request
{ "provider": "razorpay", "planTier": "premium" }

// Response 201
{ "orderId": "order_abc", "amount": 799, "currency": "INR" }
```

### `POST /api/payments/webhook`

Receives provider callbacks. **This endpoint verifies the provider signature and
is the only source of truth for payment status** — client-reported payment
results are never trusted. _(Phase 7)_

**Auth:** provider signature

The route is mounted so it can read the **raw** request body for signature
verification (the global JSON parser is bypassed for this path).

```json
// Response 200
{ "received": true }
```

---

## Admin

### `GET /api/admin/overview`

Platform metrics dashboard. _(Phase 8)_

**Auth:** admin role

```json
// Response 200
{ "metrics": [ { "label": "Active users", "value": "12,480", "trend": "up" } ] }
```

### `GET /api/admin/users`

Paginated user management list. _(Phase 8)_

**Auth:** admin role

```json
// Response 200
{ "users": [ { "id": "u_1", "email": "user@example.com", "status": "active" } ], "nextCursor": null }
```

### `GET /api/admin/reports`

Moderation report queue. _(Phase 8)_

**Auth:** admin role

```json
// Response 200
{ "reports": [ { "id": "r_1", "reason": "harassment", "status": "open" } ] }
```

---

## Conventions

### Error envelope

Every error response uses the same envelope:

```json
{ "error": { "code": "NOT_FOUND", "message": "Route not found: GET /api/nope", "details": null } }
```

- `code` — machine-readable identifier (e.g. `NOT_IMPLEMENTED`, `UNAUTHENTICATED`, `RATE_LIMITED`, `INTERNAL_ERROR`).
- `message` — human-readable description. Internal error messages are hidden in production.
- `details` — optional structured context (validation issues, etc.).

### Rate limiting

Requests are rate limited per IP:

- **General API** — 300 requests / 15 minutes.
- **Sensitive auth endpoints** — 20 requests / 15 minutes.

Exceeding a limit returns `429` with code `RATE_LIMITED`.

### Payments

The webhook endpoint is the **only source of truth** for payment status. It
verifies the provider's signature against the raw request body before trusting
any payload.

### OpenAPI / Swagger

Machine-readable **OpenAPI/Swagger generation is planned** — the tables and
examples above are the source of truth until it lands.
