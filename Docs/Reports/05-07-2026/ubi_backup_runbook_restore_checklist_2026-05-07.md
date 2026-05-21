# Ubi backup runbook and restore checklist

Date: 2026-05-07 UTC

## Purpose
Create a safe backup path for Ubi/OpenClaw state without exposing credentials, changing account security, or enabling paid resources without Adriel approval.

## Recommended strategy
Use both layers once approved:

1. Whole-server disaster recovery: DigitalOcean Droplet Backups and manual snapshots before risky changes.
2. File-level recovery: encrypted restic backup of `/home/node/.openclaw` to an approved offsite destination such as DigitalOcean Spaces.

## Current scope
Default critical state path:

- `/home/node/.openclaw`

This includes workspaces, agent state, config/state volumes, OAuth/gog state, tool installs, and credentials/config paths. Treat the full backup as sensitive.

## Sensitive handling rules
- Do not print or paste credential values into Trello, chat, logs, or reports.
- Do not create cloud access keys, buckets, paid backup resources, cron jobs, or restore jobs without Adriel approval.
- Encrypt file-level backups before they leave the host.
- Restore tests must restore into a temporary directory, never over live OpenClaw state.

## Local backup command
OpenClaw supports a first-class local backup command.

Dry-run planning only:

```bash
openclaw backup create --dry-run --json
```

Create and verify a local archive after approval:

```bash
openclaw backup create --verify
```

The local archive alone is not offsite durability. Pair it with encrypted offsite storage.

## Proposed retention
Pending Adriel approval:

- 14 daily
- 8 weekly
- 6 monthly

## Restore-test checklist
1. Create or locate an encrypted backup artifact.
2. Verify archive integrity.
3. Restore to a temporary directory, not `/home/node/.openclaw`.
4. Confirm expected top-level paths exist.
5. Confirm no credential values were printed in logs.
6. Document restore duration, backup size, and any missing paths.
7. Delete temporary restore directory only after review.

## Approval decisions needed
Adriel needs to choose one:

- DigitalOcean Droplet Backups only: easiest whole-server recovery, paid, less granular.
- Encrypted restic to Spaces only: better file-level recovery, paid storage/key setup, more configuration.
- Both: recommended for disaster recovery plus precise file restore.

