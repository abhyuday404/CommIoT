# CommIoT

CommIoT is now a Vite + React frontend backed by a lightweight local Node API.

## What Was Added

- Server-side auth with hashed passwords via `scrypt`
- Google sign-in backed by server-side ID token verification
- Session cookies stored as `HttpOnly` cookies
- Persistent JSON-backed storage for users, sessions, forum threads, and tutorial submissions
- Protected profile and contribution endpoints
- Live forum search/sort and authenticated thread publishing
- Auth-aware profile dashboard with module progress and tutorial submission

## Google Auth Setup

Create a `.env.local` file in the project root with your Google web client id:

```bash
VITE_GOOGLE_CLIENT_ID=your-google-web-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_ID=your-google-web-client-id.apps.googleusercontent.com
```

The frontend reads `VITE_GOOGLE_CLIENT_ID` for the Google Identity button, and the Node API reads `GOOGLE_CLIENT_ID` to verify the returned ID token before creating the local session cookie. The server also loads `.env` and `.env.local` directly, so no extra dotenv package is required.

The current implementation verifies Google tokens through Google's `tokeninfo` endpoint to keep the stack dependency-free. For production, replace that with JWT signature verification via Google's public keys or the official Google auth library.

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
