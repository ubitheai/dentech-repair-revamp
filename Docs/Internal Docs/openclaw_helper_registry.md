# Active helper registry

Generated: 2026-05-11T22:53Z during workspace cleanup card `aoCIrvfh`.

| Helper | Owner | Status |
| --- | --- | --- |
| `scripts/trello/active/google_auth_health_canary.mjs` | cron job payload command text inline uses gog directly; helper retained for manual canary | active/durable |
| `scripts/trello/active/repo_maintenance_nightly_check.mjs` | cron: Marcos nightly repo maintenance (4e624bd1-6b71-4922-8d22-3fa98bb002b5) | active/durable |
| `scripts/trello/active/trello_assign_ownership.mjs` | cron: Trello proactive work sweep (e272d1c9-6d5c-4618-a30f-7b1ec6bdd8c6) | active/durable |
| `scripts/trello/active/trello_calendar_1to1_audit.mjs` | manual playbook/audit (Trello Scheduled ↔ Calendar 1:1) | active/durable |
| `scripts/trello/active/trello_comment.mjs` | manual playbook (deduped Trello comments) | active/durable |
| `scripts/trello/active/trello_consolidated_maintenance.mjs` | cron: Trello proactive work sweep (e272d1c9-6d5c-4618-a30f-7b1ec6bdd8c6); gates orphan cleanup and cover audit to 6-hour cadence | active/durable |
| `scripts/trello/active/trello_cover_audit.mjs` | called by `trello_consolidated_maintenance.mjs`; standalone cron disabled 2026-05-13 | active/durable |
| `scripts/trello/active/trello_done_adjust_calendar.mjs` | cron: Trello completion confirmation check (244ab68a-bb03-4bf1-8d19-22d5caaa3b5d) | active/durable |
| `scripts/trello/active/trello_done_due_review.mjs` | manual playbook/audit (Done/dueComplete checks) | active/durable |
| `scripts/trello/active/trello_due_check.mjs` | cron: Trello completion confirmation check (244ab68a-bb03-4bf1-8d19-22d5caaa3b5d) | active/durable |
| `scripts/trello/active/trello_mark_handled.mjs` | cron: Trello comment/action intake (687769a7-8e4a-40f6-8ea4-8764d9c1c555) | active/durable |
| `scripts/trello/active/trello_orphaned_calendar_cleanup.mjs` | called by `trello_consolidated_maintenance.mjs`; standalone cron disabled 2026-05-13 | active/durable |
| `scripts/trello/active/trello_pending_next.mjs` | cron: Trello comment/action intake (687769a7-8e4a-40f6-8ea4-8764d9c1c555) | active/durable |
| `scripts/trello/active/trello_queue_worker.mjs` | deprecated/experimental queue helper; keep until bridge history is fully audited | active/durable |
| `scripts/trello/active/trello_recent_actions_poll.mjs` | cron: Trello comment/action intake (687769a7-8e4a-40f6-8ea4-8764d9c1c555) | active/durable |
| `scripts/trello/active/trello_safe_move.mjs` | manual playbook (safe Trello list moves; Adriel Focus guard) | active/durable |
| `scripts/trello/active/trello_style_card.mjs` | hook/cron/manual shared library (covers, labels, title prefixes, due/start dates) | active/durable |
| `scripts/trello/active/trello_two_week_deadline_check.mjs` | cron: Trello proactive work sweep (e272d1c9-6d5c-4618-a30f-7b1ec6bdd8c6) | active/durable |
| `scripts/trello/active/trello_webhook_pending.mjs` | deprecated compatibility helper; replaced by trello_pending_next.mjs unless referenced by old notes | active/durable |
| `scripts/trello/active/update_master_document_list.mjs` | cron: Master document list refresh (2ae24dc0-b518-46f3-96ad-d4641fe22b49) | active/durable |

## Root exceptions / excuses

- `AGENTS.md`, `SOUL.md`, `IDENTITY.md`, `USER.md`, `MEMORY.md`, `HEARTBEAT.md`: OpenClaw bootstrap/persona/state files.
- `skills/`, `memory/`, `hooks/`, `reference/`: active OpenClaw operating context or docs.
- `trello_bridge/`: active Trello webhook bridge state/config.
- `package.json`, `package-lock.json`, `node_modules/`: runtime dependencies for workspace helpers.
- Dated reports/docs at root: historical/user-facing artifacts; candidates for a later reports/docs pass, not automation-safe to bulk move blindly.
- `scripts/archive/2026-05/`: dated one-offs and `tmp_*` files moved out of root.
- `scripts/recycle-bin/`: reversible parking lot for files believed inactive but not ready to delete.
