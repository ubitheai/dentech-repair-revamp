# Workspace Root Cleanup Manifest

Created: 2026-05-11 22:58 UTC
Updated: 2026-05-11 23:12 UTC
Card: https://trello.com/c/aoCIrvfh

## Current state

- `scripts/trello/active/` exists and now contains the durable Trello/OpenClaw helpers used by active cron jobs and manual playbooks.
- `scripts/archive/2026-05/` exists and contains dated one-offs plus prior `tmp_*` files moved out of the workspace root.
- `scripts/recycle-bin/` exists as a reversible parking lot for files believed inactive but not safe to delete.
- Workspace root currently has 0 `tmp_*` files.
- Reports pass created `/home/node/.openclaw/workspace/docs/reports/` and moved 53 untracked clear report/audit/research/status artifacts into `docs/reports/MM-DD-YYYY/`, including this manifest.
- Reports pass manifest: `docs/reports/05-11-2026/workspace_reports_pass_manifest_2026-05-11.json`.
- Removed the now-empty legacy root `reports/` directory.
- Recycled stale non-document artifact `marcos_playwright_reddit_report_spawn_2026-05-08.pid` into `scripts/recycle-bin/`.
- Active cron payload path references in `/home/node/.openclaw/cron/jobs.json` were checked after the move; all referenced workspace paths exist.
- Active helper syntax gate passed: `node --check scripts/trello/active/*.mjs`.
- Second safe archive batch moved legacy Trello invitation/OTP helpers out of root after active-reference checks: `accept_trello_dynamic.mjs`, `accept_trello_full.mjs`, `accept_trello_invite.mjs`, `accept_trello_invite_with_code.mjs`, `inspect_trello_otp.mjs`.

## Active helper registry

Canonical local registry copies:

- `/home/node/.openclaw/workspace/openclaw_helper_registry.md`
- `/home/node/.openclaw/workspace/scripts/trello/active/REGISTRY.md`

The registry maps each active helper to its owner: cron job, hook/manual playbook, or deprecated compatibility.

## Root exceptions / excuses

- `AGENTS.md`, `SOUL.md`, `IDENTITY.md`, `USER.md`, `MEMORY.md`, `HEARTBEAT.md`: OpenClaw bootstrap/persona/state files.
- `skills/`, `memory/`, `hooks/`, `reference/`: active OpenClaw operating context or docs.
- `trello_bridge/`: active Trello webhook bridge state/config.
- `package.json`, `package-lock.json`, `node_modules/`: runtime dependencies for workspace helpers.
- Dockerfiles / `docker-compose.droplet.yml`: deployment/runtime artifacts.
- Ambiguous root documents that are not clearly reports: pending a shared-drive folder-name mapping before moving under `/Docs`; do not pretend a mirror structure without source folder names.
- Legacy root scripts not currently referenced by active cron/hooks: candidates for subsequent small-batch archive moves after reference checks.

## Completed first pass

1. Created `scripts/trello/active/`.
2. Created `scripts/archive/2026-05/`.
3. Created `scripts/recycle-bin/`.
4. Moved active durable Trello helpers under `scripts/trello/active/`.
5. Updated active cron payload paths to use `scripts/trello/active/...`.
6. Moved root `tmp_*`/dated one-off helpers into `scripts/archive/2026-05/`.
7. Generated an active helper registry.
8. Verified active helper syntax and cron path existence.
9. Archived one small no-active-reference legacy Trello invite/OTP batch and re-ran the same verification gate.
10. Created `docs/reports/MM-DD-YYYY/` and moved clear untracked report-style artifacts there; no git-tracked files were moved.
11. Moved this cleanup manifest into `docs/reports/05-11-2026/`, removed the empty root `reports/` directory, and recycled one stale `.pid` artifact.

## Next safe pass recommendation

Do not bulk-move the rest of root. Continue in small batches:

1. For each root script candidate, grep active cron/hooks/bridge/package references outside archive/state logs.
2. Move clearly inactive dated/one-off scripts to `scripts/archive/2026-05/`.
3. Re-run `node --check scripts/trello/active/*.mjs` and the cron path existence check.
4. Update `openclaw_helper_registry.md` only when active helper ownership changes.
5. For `/Docs`, get or derive the Google Drive folder-name mapping first; until then leave ambiguous non-report documents at root rather than inventing a mirror.
