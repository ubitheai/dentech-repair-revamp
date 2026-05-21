# Ubi backup scope inventory

Date: 2026-05-07 UTC

## Critical state
- `/home/node/.openclaw` as the default OpenClaw state tree.
- Workspace files and user-facing docs.
- Agent workspaces and state.
- OpenClaw config/state needed for gateway operation.
- OAuth/gog/GitHub/Trello related state paths, treated as sensitive.

## Sensitive credentials and config
These must be backed up only through encrypted storage and must not be printed into logs/reports:

- `.env` files
- OAuth token stores
- Google/gog state
- GitHub CLI token state
- Trello bridge environment/config
- Any cloud backup access keys or restic passwords once created

## Bulky or rebuildable candidates
These may be reviewed later for exclusion if backup size becomes a problem:

- Tool caches
- Package manager caches
- Temporary reports under `/tmp`
- Rebuildable installed CLI/tool directories
- Logs not needed for audit history

## Current size note
Marcos observed `/home/node/.openclaw` at roughly 1.9 GB during read-only inspection. Workspace-only estimates are much smaller and should not be used as the full backup size.

## Open decision
Do not implement exclusions until Adriel approves whether the priority is simple full-state recovery or smaller precise file-level backups.
