# PizzaHub

PizzaHub is a responsive Next.js App Router frontend with Better Auth authentication and MongoDB-backed sessions.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Generate a random secret with `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` and set it as `BETTER_AUTH_SECRET`. Set `MONGODB_URI` and the explicitly authorized database name in `MONGODB_DB`.
4. Configure Google OAuth credentials in Google Cloud and set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `NEXT_PUBLIC_GOOGLE_CLIENT_ID` to enable Google sign-in.
5. Set `MONGODB_TRANSACTIONS=true` for a MongoDB replica set or sharded cluster. Leave it `false` for a standalone local MongoDB instance.
6. Start the frontend with `npm run dev`.

The installed Better Auth version is 1.7.29. The Better Auth routes are mounted at `/api/auth/*`. Registration and sign-in pages are `/sign-up` and `/sign-in`. Email/password registration does not automatically sign users in; after registering, sign in from `/sign-in`. Passwords require six or more characters with at least one uppercase and one lowercase letter. Public roles are restricted to `customer` and `vendor`; role changes through user profile updates are denied.

## Sessions

Better Auth stores sessions in MongoDB and maintains the browser session using its secure session cookie. Client components can retrieve reactive session data through `authClient.useSession()`, and server components can call `getServerSession()` from `src/lib/auth.ts`. Sign out with `authClient.signOut()`.

## Backend JWT contract

This repository does not include the backend. The local handoff values are:

| Setting | Value |
| --- | --- |
| Issuer (`iss`) | `http://localhost:3000` |
| Audience (`aud`) | `http://localhost:3000` |
| JWKS endpoint | `http://localhost:3000/api/auth/jwks` |
| Algorithm | EdDSA / Ed25519 (Better Auth JWT plugin default) |
| Expiration | 15 minutes |
| Claims | `sub` (Better Auth user ID), `iss`, `aud`, `iat`, `exp`, `email`, `role` |
| Request header | `Authorization: Bearer <JWT>` |

Set `BETTER_AUTH_URL`, `JWT_ISSUER`, and `JWT_AUDIENCE` to the canonical production URLs when deploying, and configure the backend verifier with matching issuer and audience. The audience shown above is a development default, not a production API identifier. The backend should verify tokens locally with the published JWKS rather than trusting client-provided user or role data.

### Obtain a real token for backend testing

After configuring the environment and starting the app, register or sign in through the UI, then get a short-lived JWT from the client:

```ts
import { getBackendToken } from "@/lib/auth-client";

const token = await getBackendToken();
await fetch("http://localhost:4000/api/example", {
  headers: { Authorization: `Bearer ${token}` },
});
```

Or, after signing in with a browser, make an authenticated `GET` request to `http://localhost:3000/api/auth/token`; it returns `{ "token": "..." }`. Provide that token to the backend as `Authorization: Bearer <JWT>`. Do not commit real credentials or tokens.

## Validation

```bash
npm run lint
npm run build
```
