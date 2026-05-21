---
name: gog
description: Google Workspace access through gog CLI: auth health, Calendar/Gmail/Drive/Sheets checks, and safe non-destructive Google operations.
---

# Google Workspace via gog

## Accounts and environment

- Assistant account: `ubitheai@gmail.com`.
- Adriel's primary calendar/account target: `adriellpz@gmail.com`.
- For gog CLI commands, set:
  - `PATH=/home/node/.openclaw/tools/gogcli:$PATH`
  - `XDG_CONFIG_HOME=/home/node/.openclaw`
  - `GOG_ACCOUNT=ubitheai@gmail.com`
  - `GOG_KEYRING_PASSWORD=$(cat /home/node/.openclaw/credentials/gog-keyring-password)`

## Safety

- Do not print secret values or tokens.
- Do not change OAuth scopes, credentials, account security settings, sharing permissions, or delete data unless Adriel explicitly approves.
- For auth canaries, read-only smoke checks are enough: list auth state and fetch a tiny bounded Calendar/Gmail/Drive/Sheets sample.
- For Trello-linked schedule work, also use `ubi_calendar_scheduling` and `ubi_trello_ops`.

## Reporting

- If auth or access fails, report the concrete failing command area and next required action without exposing credentials.
- If a routine canary succeeds, stay quiet when the cron prompt asks for `NO_REPLY`.
