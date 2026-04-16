# Tasks (markdown)

Each task is a YAML block between `---` fences. Example:

```yaml
---
id: TASK-001
title: Scaffold Parcel landing
assignee: bolt
status: todo
priority: P1
created: 2026-04-15
---

Short description. Acceptance criteria as bullets.
```

**Status values:** `backlog`, `todo`, `in_progress`, `in_review`, `done`, `blocked`, `cancelled`

- **backlog.md** — not yet scheduled
- **active.md** — in flight or ready to pick up

Atlas moves tasks between files; Bolt updates status and notes in place.
