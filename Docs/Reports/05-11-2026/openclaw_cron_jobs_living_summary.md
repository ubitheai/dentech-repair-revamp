# OpenClaw Cron Jobs — Plain-English Living Summary

Last updated: 2026-05-12 02:25 UTC

This document explains what each recurring OpenClaw job does in normal human language. It is intentionally not a technical dump.

Quick context:
- Trello is the task source of truth.
- Google Calendar is for schedule/time blocks.
- Trello due dates are two-week close-out deadlines, not the calendar time.
- Ubi should speak up only for real progress, blockers, decisions, or useful prompts — otherwise stay quiet.
- 2026-05-08: Google/Gmail appeal was approved and OAuth access smoke-tested. Calendar-dependent jobs were re-enabled after Calendar read/write/delete, Drive read, Gmail labels, Sheets read, antacid reminder, and orphan-cleanup dry-run checks passed.
- 2026-05-12: Cron payloads were refactored to be smaller and skill-driven. Reusable Trello, scheduling, dev-safety, and Google Workspace rules now live in skills; job prompts keep only the run-specific command/objective and output behavior.

## At-a-glance

| Status | Job | When it runs | Plain-English purpose |
|---|---|---|---|
| On | Morning TODO action sweep | every morning at 6:30 AM America/Denver | Looks across Adriel’s current goals and TODOs every morning and does safe prep work Ubi can do without approval. |
| On | Cheryl nightly 3-day schedule review | every evening at 8:00 PM America/Denver | Checks the next three days of calendar plans each evening and looks for conflicts, overloaded days, missing routine blocks, or schedule decisions. |
| On | Trello completion confirmation check | every 15 minutes | After scheduled Trello work blocks end, checks whether Adriel needs to mark the task Done, Missed, Reschedule, or leave it pending. |
| On | Trello proactive work sweep | every 2 hours | Periodically reviews the Trello board and cleans up safe things: empty Backlog/Blocked parking lots, enforce owners, start dates, deadlines, and priority rules. |
| Off | Trello actionable intake poll legacy | every minute | Old disabled backup poll that was used to catch Trello-created cards/comments/moves when webhook handling was being stabilized. |
| Off | Trello actionable intake poll | every 2 minutes | Disabled replacement Trello intake poll that can catch cards, comments, mentions, and Backlog moves if near-real-time webhook flow needs a fallback. |
| On | Trello orphan calendar cleanup | every 360 minutes | Every 6 hours, delete future calendar events linked to Trello cards already in Done or marked complete. |
| On | Google auth health canary | every 360 minutes | Quietly checks Google auth health so Calendar/Gmail access failures are caught early instead of breaking downstream work. |
| On | Repo Maintenance Agent nightly workflow | every night at 2:30 AM America/Denver | Runs the repo maintenance agent from the master spec: safe code/workspace checks, security and best-practice review, nightly research, evidence reports, and Trello audit comments. |

## Details

### Morning TODO action sweep

- Status: On / active
- Runs: every morning at 6:30 AM America/Denver
- What it does: Looks across Adriel’s current goals and TODOs every morning and does safe prep work Ubi can do without approval.
- Why it exists: Keeps job search, SP Tech/client work, health routines, admin/money items, and relationship/date planning from drifting.
- What Adriel should expect: Usually stays quiet. Speaks up only when it completed something, found a real blocker, or needs a decision.
- Guardrails: Does not submit applications, send external messages, spend money, expose private info, or change production systems without approval.

### Cheryl nightly 3-day schedule review

- Status: On / active
- Runs: every evening at 8:00 PM America/Denver
- What it does: Checks the next three days of calendar plans each evening and looks for conflicts, overloaded days, missing routine blocks, or schedule decisions.
- Why it exists: Helps tomorrow and the next few days stay realistic before the day starts.
- What Adriel should expect: A short note only if something matters: conflict, blocker, hours prompt, schedule issue, or safe adjustment.
- Guardrails: Does not delete personal/recurring events without approval. Uses Trello as task truth and calendar as schedule truth.

### Trello completion confirmation check

- Status: On / active
- Runs: every 15 minutes
- What it does: After scheduled Trello work blocks end, checks whether Adriel needs to mark the task Done, Missed, Reschedule, or leave it pending.
- Why it exists: Prevents scheduled work from disappearing after the calendar time passes.
- What Adriel should expect: Prompts Adriel only when a scheduled task’s calendar time has ended and the card still needs a status decision.
- Guardrails: Uses the card’s Calendar time, not Trello due date. Trello due date is the two-week close-out deadline.

### Trello proactive work sweep

- Status: On / active
- Runs: every 2 hours
- What it does: Periodically reviews the Trello board and cleans up safe things: empty Backlog/Blocked parking lots, enforce owners, start dates, deadlines, and priority rules.
- Why it exists: Keeps Trello usable as the source of truth instead of becoming a junk drawer with better branding.
- What Adriel should expect: Usually silent progress. Speaks up for completed results, real blockers, or needed decisions.
- Guardrails: Does not do paid, destructive, credential, or final-submit actions. Uses existing calendar events when rescheduling.

### Trello actionable intake poll legacy

- Status: Off / disabled
- Runs: every minute
- What it does: Old disabled backup poll that was used to catch Trello-created cards/comments/moves when webhook handling was being stabilized.
- Why it exists: Kept as reference/fallback history, not active daily machinery.
- What Adriel should expect: Disabled, so it should not run.
- Guardrails: If re-enabled, must follow current Trello rules and tag Adriel in Trello replies.

### Trello actionable intake poll

- Status: Off / disabled
- Runs: every 2 minutes
- What it does: Disabled replacement Trello intake poll that can catch cards, comments, mentions, and Backlog moves if near-real-time webhook flow needs a fallback.
- Why it exists: Backup option for Trello event intake.
- What Adriel should expect: Disabled, so it should not run right now.
- Guardrails: If re-enabled, it should handle one Trello item at a time and make visible Trello follow-up state.

### Repo Maintenance Agent nightly workflow

- Status: On / active
- Runs: every night at 2:30 AM America/Denver
- What it does: Runs the repo maintenance agent described in the master spec. It performs safe repeatable checks, researches relevant maintenance/security updates, writes dated evidence reports, and comments useful status back to Trello.
- Why it exists: Keeps repo maintenance, DevOps/security review, UBI required changes, and nightly research moving as an actual scheduled agent rather than one-off manual checks.
- What Adriel should expect: Usually quiet unless it completes something meaningful, finds a blocker, or needs a decision. Trello receives the audit trail.
- Guardrails: Does not expose secrets, change credentials/security settings, deploy, merge, submit final changes, spend money, or perform irreversible external actions without approval. Branch/PR work remains blocked until repo path and GitHub access are configured.

### Trello orphan calendar cleanup

- Status: On / active
- Runs: every 360 minutes
- What it does: Every 6 hours, delete future calendar events linked to Trello cards already in Done or marked complete.
- Why it exists: To support Adriel’s task/calendar system.
- What Adriel should expect: A concise update only when useful.
- Guardrails: Follow current Trello/calendar rules and ask before risky actions.

## Technical reference (for Ubi)

The technical source of truth is `/home/node/.openclaw/cron/jobs.json`. Ubi should update this plain-English doc whenever cron jobs are added, removed, renamed, enabled/disabled, rescheduled, or materially reprompted.
