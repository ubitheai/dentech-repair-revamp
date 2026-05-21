# OpenClaw Cron Conflict + Prompt Audit — 2026-05-12

Source files inspected: `/home/node/.openclaw/cron/jobs.json` and `/home/node/.openclaw/cron/jobs-state.json`. Current audit time basis from Trello intake request: 2026-05-12 02:50 UTC.

## Executive finding

The recurring cron set is functional, but it is **not well-staggered**. The main issue is the Trello comment/action intake running every 60 seconds while its last recorded duration was about 104 seconds, so it can collide with itself and with every other recurring job. There is also a direct scheduled-cron collision at 02:00 UTC: Cheryl nightly review and Master document list refresh start at the same minute.

The Trello mutation ownership rule is mostly respected for Marcos, but not for Scheduler/Cheryl: the current Cheryl prompt explicitly says to update Trello for Trello-linked schedule changes. Per Adriel's requested rule, Scheduler/Cheryl should instead send a message to Ubi/main via `send.sessions` and let Ubi/main update or create Trello items under Trello rules.

## Active jobs at a glance

| Job | Agent | Schedule | Last duration | Last/next state | Trello mutation status | Skill overlap |
|---|---:|---|---:|---|---|---|
| Morning TODO action sweep | main/default | cron 30 6 * * * (America/Denver) | 218s | ok; next 2026-05-12T12:30:00.000Z | Ubi/main may update Trello if guardrails allow | ubi_trello_ops, ubi_calendar_scheduling, ubi_job_applications, ubi_lora_boundary |
| Cheryl nightly 3-day schedule review | scheduler | cron 0 20 * * * (America/Denver) | 300s | ok; next 2026-05-13T02:00:00.000Z | ⚠️ Non-main prompt may update Trello directly | ubi_calendar_scheduling, ubi_lora_boundary, ubi_trello_ops |
| Trello completion confirmation check | main | every 15 min (anchor 2026-05-05T02:51:13.942Z) | 36s | ok; next 2026-05-12T03:05:17.924Z | Ubi/main may update Trello if guardrails allow | ubi_trello_ops, ubi_calendar_scheduling |
| Trello proactive work sweep | main | every 120 min (anchor 2026-05-05T03:40:24.676Z) | 300s | error; next 2026-05-12T04:09:33.261Z | Ubi/main may update Trello if guardrails allow | ubi_trello_ops and ubi_dev_safety |
| Trello orphan calendar cleanup | main | every 360 min (anchor 2026-05-06T03:35:37.034Z) | 107s | ok; next 2026-05-12T03:43:17.445Z | Ubi/main may update Trello if guardrails allow | ubi_trello_ops, ubi_calendar_scheduling |
| Trello comment/action intake | main | every 1 min (anchor 2026-05-06T15:24:59.717Z) | 104s | ok; next 2026-05-12T02:50:59.717Z | Ubi/main may update Trello if guardrails allow | ubi_trello_ops |
| Marcos nightly repo maintenance | marcos | cron 30 2 * * * (America/Denver) | 486s | ok; next 2026-05-12T08:30:00.000Z | Non-main blocked from direct Trello, but should add send.sessions handoff wording | ubi_dev_safety |
| Memory Dreaming Promotion | main/default | cron 0 3 * * * | 525s | ok; next 2026-05-12T03:00:00.000Z | No Trello access in prompt | none stated |
| Trello cover audit | main/default | every 360 min (anchor 2026-05-07T16:35:16.133Z) | 34s | ok; next 2026-05-12T04:39:31.490Z | Ubi/main may update Trello if guardrails allow | ubi_trello_ops |
| Google auth health canary | main/default | every 360 min (anchor 2026-05-08T13:08:01.868Z) | 78s | ok; next 2026-05-12T07:11:37.882Z | No Trello access in prompt | gog |
| Master document list refresh | main/default | cron 0 8,20 * * * (America/Denver) | 245s | ok; next 2026-05-12T14:00:00.000Z | Ubi/main may update Trello if guardrails allow | gog, ubi_trello_ops |

## Conflict / overlap findings

1. **Trello comment/action intake self-overlap risk**: interval is 60s; last duration was 104s. If the scheduler does not strictly serialize per job, a new intake can start before the prior one finishes. Even if it does serialize, it creates constant pressure and late starts.
2. **Trello intake collides with nearly everything** because it runs every minute: due checks, proactive sweep, cover audit, orphan cleanup, Google canary, Marcos nightly, Morning sweep, Master document refresh, Cheryl review, and memory promotion all occur while intake is likely to be active.
3. **02:00 UTC hard collision**: Cheryl nightly 3-day schedule review and Master document list refresh both start at 02:00 UTC. Cheryl's last duration was 300s; Master refresh's last duration was 245s.
4. **Proactive sweep timeout risk**: Trello proactive work sweep's last run timed out at 300s. It starts every 2 hours and overlaps with repeated intake runs for its full window.
5. **Memory Dreaming at 03:00 UTC** overlaps with intake and due checks. It is a system job, not a Trello mutator, but it ran for 525s.

## Recommended safer schedule

Keep near-real-time Trello response, but stop overlapping heavy/background jobs:

| Job | Current | Proposed | Why |
|---|---|---|---|
| Trello comment/action intake | every 1 min | every 2 min, timeout 90s, or keep 1 min only if the runner enforces no concurrent same-job execution | Removes self-overlap pressure while still handling one event quickly. |
| Trello completion confirmation check | every 15 min, anchor currently around :05/:20/:35/:50 | every 15 min at :03/:18/:33/:48 | Avoids common top-of-hour work and gives intake a clear minute first. |
| Trello proactive work sweep | every 2h around :09, timeout 300s | every 2h at :22 with 600s timeout or reduced scope | Avoids due-check minute and gives the sweep enough time to complete or be split. |
| Trello orphan calendar cleanup | every 6h around :43 | every 6h at :37 | Keeps it away from cover audit and top-of-hour jobs. |
| Trello cover audit | every 6h around :39 | every 6h at :52 | Keeps it away from orphan cleanup and proactive sweep. |
| Google auth health canary | every 6h around :11 | every 6h at :07 | Lightweight; keep off heavy Trello minutes. |
| Master document list refresh | 08:00/20:00 America/Denver | 08:20/20:20 America/Denver | Avoids exact 20:00 conflict with Cheryl. |
| Cheryl nightly review | 20:00 America/Denver | keep 20:00 after fixing Trello handoff | Good user-facing time; just avoid direct Trello mutation. |
| Marcos nightly repo maintenance | 02:30 America/Denver | keep, but use send.sessions handoff for Trello actions | Already away from Cheryl/Master; prompt needs explicit handoff wording. |
| Morning TODO action sweep | 06:30 America/Denver | keep | No hard conflict besides intake. |
| Memory Dreaming Promotion | 03:00 UTC | keep or move to 03:30 UTC if system load matters | Non-Trello, but long-running. |

## Trello ownership / send.sessions recommendation

Policy: only Ubi/main should directly create, move, comment, or update Trello during routine automation. Marcos and Scheduler/Cheryl should hand off to Ubi/main via `send.sessions` with enough card/event context for Ubi to apply Trello rules.

Recommended wording to add to non-main crons:

```text
Do not directly create, move, comment on, or update Trello cards during this routine run. If a Trello card needs creation, update, unblock, escalation, or audit trail, send a message to Ubi/main using send.sessions with: source job name, related card/event URL or ID if any, concrete finding, requested Trello action, evidence, and urgency. Ubi/main owns Trello changes under ubi_trello_ops rules.
```

## Full active cron prompts

### Morning TODO action sweep
- id: `98b64f6f-b82e-4ed1-ae8a-852ec81d5290`
- agent: `main/default`
- schedule: cron 30 6 * * * (America/Denver)
- description: Every morning, Ubi checks Adriel's TODOs/goals and actions safe items; approval required for external/irreversible actions.
- payload kind: `agentTurn`

Full prompt:

```text
Use skills: ubi_trello_ops, ubi_calendar_scheduling, ubi_job_applications, ubi_lora_boundary.

Morning TODO/action sweep for Adriel. Find current Trello/workspace TODOs for job search, SP Tech Repair/client work, health routines, admin/money items, routines/schedule, and date planning. Do safe reversible work now; do not submit applications, send external messages, spend money, expose PII, or change production without approval. Update Trello/source docs when useful. Send Telegram only for completed work, a meaningful blocker, or a decision; otherwise reply exactly NO_REPLY.
```

### Cheryl nightly 3-day schedule review
- id: `66f8c6b6-cd26-418b-9af8-039ade2fc958`
- agent: `scheduler`
- schedule: cron 0 20 * * * (America/Denver)
- description: Nightly Cheryl review of the next 3 days: schedule conflicts, important callouts, and safe adjustments.
- payload kind: `agentTurn`

Full prompt:

```text
Use skills: ubi_calendar_scheduling, ubi_lora_boundary, ubi_trello_ops.

Cheryl nightly review: inspect the next 3 days across visible calendars, apply Cheryl defaults from the scheduling skill, and handle daily hours tracking. Make only safe non-invitation routine adjustments. For Trello-linked schedule changes, preserve 1 card = 1 event and update Trello as source of truth. Send Telegram only for important findings, safe changes made, hours prompts, blockers, or decisions; otherwise reply exactly NO_REPLY.
```

### Trello completion confirmation check
- id: `244ab68a-bb03-4bf1-8d19-22d5caaa3b5d`
- agent: `main`
- schedule: every 15 min (anchor 2026-05-05T02:51:13.942Z)
- description: Every 15 minutes, check Trello Scheduled and recent calendar-linked Routine cards whose Calendar time has ended and prompt Adriel for Done/Missed/Reschedule.
- payload kind: `agentTurn`

Full prompt:

```text
Use skills: ubi_trello_ops, ubi_calendar_scheduling.

Run: node /home/node/.openclaw/workspace/scripts/trello/active/trello_due_check.mjs
If output is exactly NO_PROMPTS, reply exactly NO_REPLY. If it outputs CONFIRMATION_PROMPTS, ask Adriel concisely for each listed item: Done, Missed, Reschedule, or Leave pending? Use calendar block end, not Trello due date. If Adriel answers Done for a calendar-linked card, move it to Done, then run trello_done_adjust_calendar.mjs <cardShortLinkOrId> and analyze freed time using scheduling rules.
```

### Trello proactive work sweep
- id: `e272d1c9-6d5c-4618-a30f-7b1ec6bdd8c6`
- agent: `main`
- schedule: every 120 min (anchor 2026-05-05T03:40:24.676Z)
- description: Periodically inspect Trello source-of-truth board, advance safe work, enforce ownership/start/deadline rules, and prevent Backlog/Blocked from becoming parking lots.
- payload kind: `agentTurn`

Full prompt:

```text
Use skills: ubi_trello_ops and ubi_dev_safety.

Review Trello board https://trello.com/b/sKapJDvB/ubi-command-board as source of truth. Advance safe work, enforce ownership/start/deadline/style rules, and prevent Backlog/Blocked from becoming parking lots. Run trello_two_week_deadline_check.mjs and trello_assign_ownership.mjs. Do not alter Adriel Focus, archived cards, credentials, Browserbase, paid/destructive/final-submit actions, production, or Scheduled-to-Done unless skill rules allow. Comment/tag @adriellopez1 only for concrete evidence, blockers, or decisions. If no safe useful progress, reply exactly NO_REPLY.
```

### Trello orphan calendar cleanup
- id: `62814354-e0d8-4696-8f8f-3555f658322b`
- agent: `main`
- schedule: every 360 min (anchor 2026-05-06T03:35:37.034Z)
- description: Every 6 hours, delete future calendar events linked to Trello cards already in Done or marked complete.
- payload kind: `agentTurn`

Full prompt:

```text
Use skills: ubi_trello_ops, ubi_calendar_scheduling.

Run: node /home/node/.openclaw/workspace/scripts/trello/active/trello_orphaned_calendar_cleanup.mjs
If it deletes events, summarize what changed. If it deletes nothing, reply exactly NO_REPLY.
```

### Trello comment/action intake
- id: `687769a7-8e4a-40f6-8ea4-8764d9c1c555`
- agent: `main`
- schedule: every 1 min (anchor 2026-05-06T15:24:59.717Z)
- description: Every minute, poll Trello for new comments/card actions and handle one pending actionable Trello event so comments do not sit silently.
- payload kind: `agentTurn`

Full prompt:

```text
Use skill: ubi_trello_ops.

Trello intake: run trello_recent_actions_poll.mjs, then trello_pending_next.mjs. If the second command outputs exactly NO_TRELLO_ACTIONS, reply exactly NO_REPLY. If it outputs JSON, handle that single event using Trello as source of truth. For Adriel comments, do the safe requested action or comment @adriellopez1 with concrete status/blocker/next step. Do not alter archived cards or Adriel Focus except when explicitly asked. After handling, run trello_mark_handled.mjs <actionId>.
```

### Marcos nightly repo maintenance
- id: `4e624bd1-6b71-4922-8d22-3fa98bb002b5`
- agent: `marcos`
- schedule: cron 30 2 * * * (America/Denver)
- description: Nightly Marcos repo-maintenance agent workflow: safe checks, research, and dated reports; Ubi handles Trello follow-up only for blockers, decisions, failures, or new action items.
- payload kind: `agentTurn`

Full prompt:

```text
Use skill: ubi_dev_safety.

Marcos nightly workflow. Read /home/node/.openclaw/workspace-marcos/AGENTS.md and /home/node/.openclaw/workspace/repo_maintenance_agent_master_2026-05-06.md. Run repo_maintenance_nightly_check.mjs, do a concise primary-source maintenance/security research pass, dedupe findings, and write a dated report in /home/node/.openclaw/workspace/repo_maintenance_research_reports/. Include checks run, sources, proposed safe changes, approval-gated changes, blockers, and Action items (or 'Action items: none'). Do not manage Trello directly during routine runs; Ubi owns Trello/Drive follow-up. No paid, credential, production, merge, destructive, or final-submit actions. Telegram only for meaningful completed result, real blocker, or decision; otherwise reply exactly NO_REPLY.
```

### Memory Dreaming Promotion
- id: `c160135f-a617-45ce-8b4f-777adc1a90cc`
- agent: `main/default`
- schedule: cron 0 3 * * *
- description: [managed-by=memory-core.short-term-promotion] Promote weighted short-term recalls into MEMORY.md (limit=10, minScore=0.800, minRecallCount=3, minUniqueQueries=3, recencyHalfLifeDays=14, maxAgeDays=30).
- payload kind: `systemEvent`

Full payload text:

```text
__openclaw_memory_core_short_term_promotion_dream__
```

### Trello cover audit
- id: `4a74ded4-a6ee-489e-86af-ff9184b7d55a`
- agent: `main/default`
- schedule: every 360 min (anchor 2026-05-07T16:35:16.133Z)
- description: Every 6 hours, verify open Trello cards have context covers and priority labels; fix missing styling without touching archived cards.
- payload kind: `agentTurn`

Full prompt:

```text
Use skill: ubi_trello_ops.

Run: node /home/node/.openclaw/workspace/scripts/trello/active/trello_cover_audit.mjs
If it fixes anything, summarize what changed. If missingBefore is 0 and remaining counts are 0, reply exactly NO_REPLY.
```

### Google auth health canary
- id: `9ce009b8-9698-402c-9fad-32f51ace4f01`
- agent: `main/default`
- schedule: every 360 min (anchor 2026-05-08T13:08:01.868Z)
- description: 
- payload kind: `agentTurn`

Full prompt:

```text
Use skill: gog.

Run the Google auth health canary with exec only: set gog environment from the skill, then run gog auth list and fetch at most one calendar event from adriellpz@gmail.com for the next hour using --json --no-input. If both pass, reply exactly NO_REPLY. If either fails, summarize the concrete failure and say Calendar/Gmail auth may need attention.
```

### Master document list refresh
- id: `2ae24dc0-b518-46f3-96ad-d4641fe22b49`
- agent: `main/default`
- schedule: cron 0 8,20 * * * (America/Denver)
- description: 
- payload kind: `agentTurn`

Full prompt:

```text
Use skills: gog, ubi_trello_ops.

Run: node /home/node/.openclaw/workspace/scripts/trello/active/update_master_document_list.mjs
If it succeeds, reply exactly NO_REPLY. If it fails, comment on Trello card https://trello.com/c/uuvbdqAm with the concrete error/blocker, then reply with the blocker.
```

