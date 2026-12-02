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

## Menu API

The homepage and Browse Menu read live menu data from `GET /api/menu-items`; no menu items are hardcoded in the UI. The route reads approved, available documents from the `menuItems` collection and joins each `vendorId` to the Better Auth `user` collection for the vendor's `businessName`.

| Query | Description |
| --- | --- |
| `q` | Optional case-insensitive search by item name. |
| `limit` | Number of items to return (1–48, default 9). |
| `page` | 1-based page number. |
| `category` | Optional exact category filter, such as `Classic Pizzas`. |
| `location` | Optional exact location filter. |
| `sort` | `newest` (default), `price-asc`, or `price-desc`. |

Responses use the shape `{ "items": MenuItem[], "total": number, "page": number, "limit": number, "totalPages": number, "locations": string[] }`. Only `status: "approved"` items with availability on are public. Errors return `{ "error": string, "message": string }` with a `400` or `500` status.

`GET /api/menu-items/[id]` returns `{ "item": MenuItem }` for a single approved, available item, or `404` when it is missing, pending, rejected, or unavailable.

### Vendor menu APIs

Vendor routes require a Better Auth session for a user whose role is `vendor`. They read and write only that vendor's documents.

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/vendor/menu-items` | List the signed-in vendor's items, including approval and availability status. |
| `POST` | `/api/vendor/menu-items` | Create an item. New items start as `pending`. |
| `GET` | `/api/vendor/menu-items/[id]` | Read one of the vendor's items. |
| `PATCH` | `/api/vendor/menu-items/[id]` | Update details or toggle `isAvailable`. Detail changes to approved or rejected items reset them to `pending`. |
| `DELETE` | `/api/vendor/menu-items/[id]` | Delete one of the vendor's items. |

For local demos, seed sample vendors and approved menu items with:

```bash
npm run seed:menu
```

The seed script is optional and keeps all demo content in MongoDB, not in the frontend. Skip it in production and publish real approved items through your vendor workflow.

## Backend JWT contract

This repository includes the public menu routes at `/api/menu-items` and the session-protected vendor menu routes at `/api/vendor/menu-items`. Other authenticated business APIs live in the separate backend. The local handoff values are:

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
