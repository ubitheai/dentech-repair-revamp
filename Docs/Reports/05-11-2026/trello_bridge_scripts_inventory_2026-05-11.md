# Trello Bridge and Update Scripts Ubi Actually Uses

Created: 2026-05-11 UTC  
Source Trello card: https://trello.com/c/qUTewzUq

## Short answer

Yes, there are too many loose one-off files in the workspace. The actual Trello bridge/update workflow is much smaller than the file pile makes it look.

This inventory lists the scripts Ubi currently uses or that are wired into active OpenClaw hooks/cron jobs. It intentionally excludes `tmp_*`, dated one-off handlers, old invite/OTP scripts, and historical experiments unless they are actively referenced by a hook, cron job, or current operating rule.

## How I verified this

I checked:

- `/home/node/.openclaw/cron/jobs.json` for active OpenClaw cron jobs.
- `/home/node/.openclaw/workspace/hooks/trello-bridge-start/` for startup hooks.
- `/home/node/.openclaw/workspace/openclaw_helper_registry.md` for the prior helper registry.
- The script headers and obvious entry points for the Trello bridge/update scripts.

## Active ingress / bridge scripts

| Script | Actually used by | What it does |
|---|---|---|
| `hooks/trello-bridge-start/HOOK.md` | OpenClaw workspace hook metadata | Declares the startup hook that launches the Trello bridge when the gateway starts. |
| `hooks/trello-bridge-start/handler.js` | OpenClaw `gateway:startup` hook | Starts the Trello bridge starter in the background and logs startup attempts. |
| `hooks/trello-bridge-start/package.json` | Hook package metadata | Makes the hook folder a runnable hook package. No business logic. |
| `trello_bridge/start_bridge.mjs` | Startup hook and manual restart path | Guarded launcher for the bridge server. Checks the PID file, avoids duplicate bridge processes, starts `server.mjs`, and writes `trello_bridge/state/server.pid`. |
| `trello_bridge/server.mjs` | Local Trello webhook bridge | Receives Trello callbacks at `/trello`, validates token/signature, converts relevant Trello actions into actionable OpenClaw hook wakes, queues them, dedupes action IDs, and writes bridge state/log JSONL files. |
| `trello_recent_actions_poll.mjs` | Active cron: `Trello comment/action intake`; fallback/queue poll | Polls recent Trello board actions for created cards, comments, and card moves. Queues actionable events into `trello_bridge/state/actionable_pending.jsonl`, dedupes queued IDs, and also runs a throttled cover guard. |
| `trello_pending_next.mjs` | Active cron: `Trello comment/action intake`; manual intake | Reads the next unhandled actionable Trello event from the pending JSONL queue and leases it in `actionable_inflight.json` so only one handler acts on it. |
| `trello_mark_handled.mjs` | Active cron/intake handlers after a Trello event is handled | Marks an action ID handled in `actionable_handled_ids.json` and clears the in-flight lease. |
| `trello_webhook_pending.mjs` | Legacy/manual bridge support | Reads older `actionable.jsonl` bridge output with a cursor. It is not the current primary intake path, but remains useful for manual inspection/backward compatibility. |

## Active Trello update/helper scripts

| Script | Actually used by | What it does |
|---|---|---|
| `trello_comment.mjs` | Manual/card handling, recurring Trello work | Posts comments to a Trello card, automatically includes `@adriellopez1`, and dedupes very recent identical Ubi comments. This is the main safe comment helper. |
| `trello_style_card.mjs` | Intake poll, cover audit, deadline check, manual styling | Applies Ubi's board style rules: priority prefix/label, cover color, start/due defaults, and title normalization safeguards. Exported `styleCard()` is used by other scripts. |
| `trello_safe_move.mjs` | Manual/card handling | Moves cards between lists while failing closed around Adriel Focus unless the exact move is explicitly approved. This is the preferred move helper. |
| `trello_due_check.mjs` | Active cron: `Trello completion confirmation check` every 15 minutes | Looks at Scheduled cards and recent Routine calendar-linked cards whose `Calendar time:` has ended, then produces Done/Missed/Reschedule confirmation prompts. |
| `trello_done_adjust_calendar.mjs` | Completion follow-up when Adriel confirms Done | Sets a short Done review due date and trims the linked Google Calendar event to the completion time when a calendar-linked card is finished early. |
| `trello_orphaned_calendar_cleanup.mjs` | Active cron: `Trello orphan calendar cleanup` every 6 hours | Deletes future Google Calendar events linked to cards already in Done or marked complete, while preserving protected recurring routines like antacid. |
| `trello_two_week_deadline_check.mjs` | Active cron: `Trello proactive work sweep` | Audits open active cards for missing start dates and cards older than the 2-week horizon; escalates aging items and styles them. |
| `trello_assign_ownership.mjs` | Active cron: `Trello proactive work sweep` | Enforces rough Ubi-vs-Adriel ownership assignment based on list and card content. |
| `trello_cover_audit.mjs` | Active cron: `Trello cover audit` every 6 hours | Finds open cards missing a cover or priority label and fixes them through `trello_style_card.mjs`. |
| `trello_calendar_1to1_audit.mjs` | Manual/workflow audit | Audits strict 1:1 Trello Scheduled card to Google Calendar event links. I did not find an active cron entry for it, so treat it as manual/on-demand. |
| `trello_done_due_review.mjs` | Manual/workflow review | Reviews Done/review due behavior. I did not find an active cron entry, so treat it as on-demand until wired. |
| `trello_calendar_workflow.md` | Human/system reference | Documentation, not code. Explains the Trello/Calendar workflow. |

## Adjacent update scripts that matter but are not Trello bridge core

| Script | Actually used by | What it does |
|---|---|---|
| `update_master_document_list.mjs` | Active cron: `Master document list refresh` twice daily | Refreshes the Master Document List Google Sheet from Drive/Docs metadata. It may comment on a Trello card if it fails, but it is not part of Trello intake itself. |
| `google_auth_health_canary.mjs` | Google auth canary/manual checks | Checks Google auth health. Cron currently runs an inline command instead of this script, so this is support code rather than core Trello bridge code. |
| `repo_maintenance_nightly_check.mjs` | Active cron: `Marcos nightly repo maintenance` | Repo/security/reporting maintenance. It can produce Trello follow-up work, but Marcos should not directly mutate Trello during routine runs. |

## Not actually active, despite the clutter

These categories are noise until proven otherwise:

- `tmp_*` files: one-off scratch scripts from past card handling. They should not be treated as durable automation.
- Dated handlers like `handle_trello_email_2026_05_05_1548.py` or `handle_trello_batch_2026_05_06_1822.mjs`: historical fixes/migrations.
- Invite/OTP/browser files like `accept_trello_invite*.mjs` and `inspect_trello_otp.mjs`: setup-era helpers.
- Old daemon/queue experiments like `trello_mention_daemon.mjs` and `trello_queue_worker.mjs`: superseded by the current bridge plus cron-backed intake queue unless re-verified.

## Current active cron jobs touching Trello

| Cron job | Enabled | Main scripts |
|---|---:|---|
| `Trello completion confirmation check` | Yes | `trello_due_check.mjs`, then `trello_done_adjust_calendar.mjs` on Done confirmation. |
| `Trello proactive work sweep` | Yes | `trello_two_week_deadline_check.mjs`, `trello_assign_ownership.mjs`, plus agent-driven safe board work. |
| `Trello orphan calendar cleanup` | Yes | `trello_orphaned_calendar_cleanup.mjs`. |
| `Trello comment/action intake` | Yes | `trello_recent_actions_poll.mjs`, `trello_pending_next.mjs`, `trello_mark_handled.mjs`. |
| `Trello cover audit` | Yes | `trello_cover_audit.mjs`, which uses `trello_style_card.mjs`. |
| `Master document list refresh` | Yes | `update_master_document_list.mjs`; comments to Trello only on failure. |
| `Trello actionable intake poll legacy` | No | Old poll job, disabled. |
| `Trello actionable intake poll` | No | Old poll job, disabled. |

## My take

The active core is about 15 files, not hundreds. The mess is mostly leftover one-offs and dated `tmp_*` scripts. The next cleanup should be:

1. Create `scripts/trello/active/` or similar and move durable helpers there.
2. Create `scripts/archive/2026-05/` for dated one-offs and `tmp_*` files.
3. Keep a generated registry that maps each active helper to its owner: hook, cron job, manual playbook, or deprecated.
4. Update cron job commands only after moving files, with one small tested change at a time.

Do not delete anything yet without a quick backup/versioning pass. The clutter is ugly, but blind deletion would be a rake.