# Active helper registry

Generated: 2026-05-11T22:53Z during workspace cleanup card `aoCIrvfh`.

| Helper | Owner | Status |
| --- | --- | --- |
| `scripts/trello/active/google_auth_health_canary.mjs` | cron job payload command text inline uses gog directly; helper retained for manual canary | active/durable |
| `scripts/trello/active/repo_maintenance_nightly_check.mjs` | cron: Marcos nightly repo maintenance (4e624bd1-6b71-4922-8d22-3fa98bb002b5) | active/durable |
| `scripts/trello/active/trello_assign_ownership.mjs` | cron: Trello proactive work sweep (e272d1c9-6d5c-4618-a30f-7b1ec6bdd8c6) | active/durable |
| `scripts/trello/active/trello_calendar_1to1_audit.mjs` | manual playbook/audit (Trello Scheduled ↔ Calendar 1:1) | active/durable |
| `scripts/trello/active/trello_comment.mjs` | manual playbook (deduped Trello comments) | active/durable |
| `scripts/trello/active/trello_cover_audit.mjs` | cron: Trello cover audit (4a74ded4-a6ee-489e-86af-ff9184b7d55a) | active/durable |
| `scripts/trello/active/trello_done_adjust_calendar.mjs` | cron: Trello completion confirmation check (244ab68a-bb03-4bf1-8d19-22d5caaa3b5d) | active/durable |
| `scripts/trello/active/trello_done_due_review.mjs` | manual playbook/audit (Done/dueComplete checks) | active/durable |
| `scripts/trello/active/trello_due_check.mjs` | cron: Trello completion confirmation check (244ab68a-bb03-4bf1-8d19-22d5caaa3b5d) | active/durable |
| `scripts/trello/active/trello_mark_handled.mjs` | cron: Trello comment/action intake (687769a7-8e4a-40f6-8ea4-8764d9c1c555) | active/durable |
| `scripts/trello/active/trello_nightly_scheduled_resolution.mjs` | proposed cron/manual dry-run report helper; no live cron enabled | active/durable |
| `scripts/trello/active/trello_orphaned_calendar_cleanup.mjs` | cron: Trello orphan calendar cleanup (62814354-e0d8-4696-8f8f-3555f658322b) | active/durable |
| `scripts/trello/active/trello_pending_next.mjs` | cron: Trello comment/action intake (687769a7-8e4a-40f6-8ea4-8764d9c1c555) | active/durable |
| `scripts/trello/active/trello_queue_worker.mjs` | deprecated/experimental queue helper; keep until bridge history is fully audited | active/durable |
| `scripts/trello/active/trello_recent_actions_poll.mjs` | cron: Trello comment/action intake (687769a7-8e4a-40f6-8ea4-8764d9c1c555) | active/durable |
| `scripts/trello/active/trello_safe_move.mjs` | manual playbook (safe Trello list moves; Adriel Focus guard) | active/durable |
| `scripts/trello/active/trello_style_card.mjs` | hook/cron/manual shared library (covers, labels, title prefixes, due/start dates) | active/durable |
| `scripts/trello/active/trello_two_week_deadline_check.mjs` | cron: Trello proactive work sweep (e272d1c9-6d5c-4618-a30f-7b1ec6bdd8c6) | active/durable |
| `scripts/trello/active/trello_webhook_pending.mjs` | deprecated compatibility helper; replaced by trello_pending_next.mjs unless referenced by old notes | active/durable |
| `scripts/trello/active/update_master_document_list.mjs` | cron: Master document list refresh (2ae24dc0-b518-46f3-96ad-d4641fe22b49) | active/durable |

## Root exceptions / excuses

Detailed 2026-05-12 pass: `Docs/Reports/05-12-2026/workspace_root_cleanup_justification_2026-05-12.md`.

- `AGENTS.md`, `SOUL.md`, `IDENTITY.md`, `USER.md`, `MEMORY.md`, `HEARTBEAT.md`: OpenClaw bootstrap/persona/state files.
- `skills/`, `memory/`, `hooks/`, `reference/`, `taskflow/`, `state/`: active OpenClaw operating context, durable task state, or docs.
- `trello_bridge/`: active Trello webhook bridge state/config.
- `package.json`, `package-lock.json`, `node_modules/`: runtime dependencies for workspace helpers.
- `trello_due_check_state.json`: active state file used by `scripts/trello/active/trello_due_check.mjs`.
- `docker-compose.droplet.yml`: conventional root compose/deploy file; keep at root because deploy docs and CI expect `workspace/docker-compose.droplet.yml`.
- `infra/docker/`: Docker image definitions moved out of root; build comments updated to the new paths.
- `infra/windows/`: Windows/PowerShell deployment/browser helpers moved out of root.
- `scripts/manual/fill_versapay_pre_submit.js`, `scripts/manual/update_cron_living_doc.py`, `scripts/manual/update_hours_worked.py`: documented manual helpers moved out of root after current docs were updated.
- `assets/ubi-profile-picture.png`, `assets/ubi-profile-picture.svg`: Ubi avatar/source assets moved out of root.
- Project folders (`UbiClawBot/`, `ubi-react-spa/`, `sptechrepair-overhaul/`): separate work trees, not loose root clutter.
- `scripts/archive/2026-05/`: dated one-offs and `tmp_*` files moved out of root, including `root-cleanup-20260512/`.
- `scripts/recycle-bin/`: reversible parking lot for files believed inactive but not ready to delete.
