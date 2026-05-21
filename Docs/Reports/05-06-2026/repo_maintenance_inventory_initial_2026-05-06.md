# Repo-maintenance initial inventory

Created: 2026-05-06 UTC
Parent Trello card: https://trello.com/c/RTT0zQS0
Inventory child card: https://trello.com/c/Mloz5kz4

## Scope inspected so far
Workspace root: `/home/node/.openclaw/workspace`
Git status: no Git repository detected at the workspace root (`git rev-parse --show-toplevel` returned no repo).
File count sampled: 134 files within max depth 2.

## Key runtime / dependency signals
- Node workspace package: `package.json`, CommonJS package type.
- Node dependencies currently visible: `@browserbasehq/sdk`, `playwright`, `playwright-core`.
- Root npm test script is placeholder: `echo "Error: no test specified" && exit 1`.
- Python helper scripts are used for calendar/Trello/Drive/admin one-off and durable workflows.
- Docker-related files exist: `infra/docker/Dockerfile.openclaw-browser-deps`, `infra/docker/Dockerfile.openclaw-ubi-tools`, `docker-compose.droplet.yml`.

## Durable OpenClaw/Trello automation observed
- Trello source-of-truth doc: `TRELLO_SOURCE_OF_TRUTH.md`.
- Workspace instructions and safety/workflow rules: `AGENTS.md`.
- Active helper registry: `openclaw_helper_registry.md`.
- Trello bridge/hook files: `trello_bridge/server.mjs`, `trello_bridge/start_bridge.mjs`, `hooks/trello-bridge-start/*`.
- Active Trello helpers include: `trello_recent_actions_poll.mjs`, `trello_pending_next.mjs`, `trello_mark_handled.mjs`, `trello_comment.mjs`, `trello_style_card.mjs`, `trello_due_check.mjs`, `trello_done_adjust_calendar.mjs`, `trello_calendar_1to1_audit.mjs`, `trello_orphaned_calendar_cleanup.mjs`, `trello_two_week_deadline_check.mjs`, `trello_assign_ownership.mjs`.

## Existing known operational issue relevant to maintenance
- Google/gog OAuth was recently recorded as failing with `invalid_grant`; this may block Calendar/Gmail/Drive verification or Drive uploads until refreshed.
- GitHub CLI/auth also appears to have a separate scheduled access/setup card; branch/PR automation should remain blocked until Git/GitHub access is configured.

## Immediate inventory gaps / next checks
1. Enumerate cron job definitions and owners from `/home/node/.openclaw/cron/jobs.json` if available.
2. Inspect hooks and Trello bridge service state/config.
3. Identify all files that may contain credentials/state and classify as do-not-upload/do-not-share.
4. Check dependency lockfiles and package audit status without making changes.
5. Identify which helper scripts are durable versus one-off and whether registry is current.
6. Identify a version-control plan, since the workspace root is not currently a Git repo.

## Early risk notes
- Placeholder npm test means code-quality gate is not yet meaningful.
- No detected Git repo at workspace root means separate-branch PR workflow cannot operate here until repo location/access is clarified or configured.
- Several helpers interact with Trello/Calendar/Drive; approval/credential boundaries must be preserved.
