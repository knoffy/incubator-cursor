# Incubator (Cursor-native)

**Repo:** [github.com/knoffy/incubator-cursor](https://github.com/knoffy/incubator-cursor)

Control plane is **Cursor**. No Python ADK, no orchestrator dashboard.

- **Atlas** (CEO): `.cursor/rules/atlas.mdc` + `agents/atlas/soul.md`
- **Bolt** (Engineer): `.cursor/rules/bolt.mdc` + `agents/bolt/soul.md`
- **Tasks**: `tasks/active.md`, `tasks/backlog.md`
- **Approvals**: Neon Postgres + optional mirror `approvals/pending.md`; minimal UI in `approval-ui/`

## Quick start

1. Open this folder in Cursor.
2. Say **“Wake Atlas”** or **“Wake Bolt”** and give a concrete ask.
3. For governance decisions, Atlas inserts into Neon and you resolve at the deployed **approval UI** URL (set `NEXT_PUBLIC_APPROVAL_UI_URL` in `.env` from [`.env.example`](.env.example) if you want links in chat).

## Approval UI

See [approval-ui/README.md](approval-ui/README.md) for env vars and deploy. After Vercel deploy, add **`DATABASE_URL`** (or `NEON_DATABASE_URL`) in the Vercel project settings so `/api/approvals` works.

## Database migration

Apply [`db/migrations/001_approvals.sql`](db/migrations/001_approvals.sql) in the Neon SQL Editor (or `psql`). The Neon MCP in Cursor may only expose auth tooling; running SQL in the Neon console is the reliable path.
