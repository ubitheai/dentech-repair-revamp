# DigitalOcean backup findings for Ubi/OpenClaw

Created: 2026-05-05 UTC

## Goal
Protect Ubi/OpenClaw workspace, memory, Kanban/taskflow state, config, and recoverability if the Droplet or local files break.

## Current workspace size
- `/home/node/.openclaw/workspace`: ~25 MB at last check.
- Important directories/files include: `memory`, `kanban`, `taskflow`, `trello_bridge`, `state`, project files, and selected OpenClaw config/credential references.

## DigitalOcean options found

### 1. DigitalOcean Droplet Backups
- Whole-Droplet managed backups.
- Best for disaster recovery if the server is deleted, corrupted, or badly misconfigured.
- Simple to enable from DigitalOcean.
- Tradeoff: restores the whole server/image, not ideal for restoring one accidentally changed file.

### 2. DigitalOcean Snapshots
- Manual/on-demand Droplet or Volume images.
- DO docs/search result showed pricing around `$0.06/GB-month` for Droplet/Volume snapshots.
- Good before risky upgrades or major config changes.
- Tradeoff: not a complete automated daily file-level backup plan by itself.

### 3. DigitalOcean Spaces + restic/rclone
- S3-compatible object storage; DO product page/search result showed Spaces starting around `$5/mo`.
- Best for encrypted file-level backups of just the important OpenClaw/Ubi data.
- Recommended tooling: `restic` for encrypted deduplicated backups, optionally `rclone` for storage backend management.
- Tradeoff: requires setup, retention policy, restore testing, and secret handling.

## Recommendation
Use “belt and suspenders”:

1. Enable **DigitalOcean Droplet Backups** for whole-server recovery.
2. Add **encrypted restic backups to DigitalOcean Spaces** for file-level recovery of Ubi/OpenClaw state.
3. Use **manual snapshots** before major OpenClaw/server upgrades.

This gives:
- Whole-server undo button.
- Precise recovery for memory/config/kanban/taskflow files.
- Safer maintenance/upgrades.

## Setup decisions needed from Adriel
- Confirm DigitalOcean is the backup provider.
- Confirm whether to enable Droplet Backups in DO dashboard.
- Create/provide a DigitalOcean Spaces bucket and access key, or authorize Ubi to help set it up.
- Decide retention target, suggested starter:
  - Daily backups: keep 14
  - Weekly backups: keep 8
  - Monthly backups: keep 6

## Do not do without approval
- Do not create paid DigitalOcean resources without Adriel approval.
- Do not expose or print backup credentials.
- Do not include unnecessary sensitive secrets in human-readable backup logs.
