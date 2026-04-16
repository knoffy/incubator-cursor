# Incubator (Cursor-native)

Control plane is **Cursor**. No Python ADK, no orchestrator dashboard.

- **Atlas** (CEO): `.cursor/rules/atlas.mdc` + `agents/atlas/soul.md`
- **Bolt** (Engineer): `.cursor/rules/bolt.mdc` + `agents/bolt/soul.md`
- **Tasks**: `tasks/active.md`, `tasks/backlog.md`
- **Approvals**: Neon Postgres + optional mirror `approvals/pending.md`; minimal UI in `approval-ui/`

## Quick start

1. Open this folder in Cursor.
2. Say **“Wake Atlas”** or **“Wake Bolt”** and give a concrete ask.
3. For governance decisions, Atlas inserts into Neon and you resolve at the deployed **approval UI** URL (set `NEXT_PUBLIC_APPROVAL_UI_URL` locally if you want links in chat).

## Approval UI

See [approval-ui/README.md](approval-ui/README.md) for env vars and deploy.

## Database migration

Apply `db/migrations/001_approvals.sql` to your Neon database (Neon SQL Editor or `psql`).
