# Radicale POC status

Date: 2026-05-08 UTC
Trello: https://trello.com/c/knwFIKtT

## Scope used
Implemented a local-only Radicale proof of concept. No public exposure, no real schedule data, and no calendar migration.

## What was created
- POC directory: `/home/node/.openclaw/workspace/radicale-poc`
- Radicale package installed into local vendor dir: `/home/node/.openclaw/workspace/radicale-poc/vendor`
- Local-only config: `/home/node/.openclaw/workspace/radicale-poc/config/config`
- Local auth file: `/home/node/.openclaw/workspace/radicale-poc/config/users`
- Local credentials file, chmod 600: `/home/node/.openclaw/workspace/radicale-poc/config/poc-credentials.txt`
- Start script: `/home/node/.openclaw/workspace/radicale-poc/scripts/start_radicale_local.sh`
- CalDAV smoke test script: `/home/node/.openclaw/workspace/radicale-poc/scripts/test_radicale_caldav.py`
- Backup folder: `/home/node/.openclaw/workspace/radicale-poc/backups`

## Current runtime
Radicale is running local-only on:

`http://127.0.0.1:5232/`

It is bound to localhost only, not publicly exposed.

## Smoke test result
Passed local CalDAV smoke test:
- create event;
- read event by UID;
- update event;
- create recurring event with RRULE;
- include VALARM reminder data;
- delete test events;
- create local data backup tarball.

The first test found a line-folding issue in a naive UID assertion for recurring events. The server had stored the recurring event correctly. The test script was fixed to handle folded iCalendar lines, then passed.

## Cleanup done
Temporary POC events were deleted after testing. The test calendar remains.

## Backup
A local data backup tarball was created under:

`/home/node/.openclaw/workspace/radicale-poc/backups`

## Remaining blockers before real use
Do not migrate real schedule yet. Remaining requirements:

1. Android test: Adriel would need DAVx5 or another CalDAV sync app plus a calendar app.
2. Reminder reliability test: verify Android notification fires from a Radicale VALARM event.
3. PC/web UX decision: choose Thunderbird, OneCalendar, InfCloud/CalDavZAP style web client, or another CalDAV client.
4. Security decision: approve whether to expose Radicale beyond localhost.
5. If exposed, complete hardening: TLS, auth, firewall/reverse proxy rules, backups, monitoring, and restore test.
6. Build a real Trello to CalDAV adapter only after the local POC and Android reminder test pass.

## Recommendation
Radicale is viable as a free CalDAV backend for Ubi automation. The local API path works. The biggest unresolved question is not server functionality, it is whether Adriel likes the client experience and whether Android reminders are reliable enough.
