# Engineer workspace

**Bolt** (and **Iris**) read and write files **only here** (or under the path set by `workspace.root` in `config.yaml` / `INCUBATOR_WORKSPACE`).

Suggested layout (optional):

```
workspace/
  parcel/           # app code — Next.js, etc.
  design/           # Iris: specs, tokens, screen notes
  notes/            # short runbooks or handoff notes
```

This directory is tracked in git unless you add it to `.gitignore`. Secrets must not be committed; use env files outside the workspace or `.env` at repo root (gitignored).
