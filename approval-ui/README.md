# Approval UI

Minimal Next.js app: lists pending rows from Neon `approvals` and resolves them.

## Setup

1. Create a Neon project and run [../db/migrations/001_approvals.sql](../db/migrations/001_approvals.sql) in the SQL Editor.
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL`.
3. `npm install && npm run dev` — open http://localhost:3000

## Deploy (Vercel)

- Root directory: `approval-ui` (or deploy this folder as its own repo).
- **Required** environment variable on the Vercel project:
  - `DATABASE_URL` or `NEON_DATABASE_URL` — Neon connection string (use the **pooled** string for serverless if Neon recommends it).

After the first deploy, add the env var in the Vercel dashboard (Project → Settings → Environment Variables), then **Redeploy**.

After deploy, set `NEXT_PUBLIC_APPROVAL_UI_URL` in the **main Incubator repo** `.env` (optional) so Atlas can paste the approval UI link in chat.

## Security

This UI has **no authentication** — use only for personal use, or protect with Vercel deployment protection / password middleware later.
