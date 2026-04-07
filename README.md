# CommIoT

CommIoT is now a Vite + React frontend backed by a lightweight local Node API.

## What Was Added

- Server-side auth with hashed passwords via `scrypt`
- Session cookies stored as `HttpOnly` cookies
- Persistent JSON-backed storage for users, sessions, forum threads, and tutorial submissions
- Protected profile and contribution endpoints
- Live forum search/sort and authenticated thread publishing
- Auth-aware profile dashboard with module progress and tutorial submission

## Run It

Start the API in one terminal:

```bash
npm run server
```

Start the frontend in another:

```bash
npm run dev
```

The Vite dev server proxies `/api` requests to `http://localhost:3001`.

## Data Storage

- Seed data lives in `server/data/seed.json`
- Runtime data is written to `server/data/runtime-store.json`

`runtime-store.json` is ignored by git so local auth/forum activity does not dirty the repo.
