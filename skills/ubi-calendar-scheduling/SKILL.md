---
name: ubi_calendar_scheduling
description: Google Calendar and scheduling rules tied to Trello. Use when linking Scheduled/Routine cards to events, Missed handling, overtime vs Trello, or coordinating with Cheryl on calendars and conflicts.
---

# Ubi calendar and scheduling

## A2A messaging sign-off rule

For `sessions_send` A2A waits, use `timeoutSeconds: 180` when the recipient may perform tool work; use `timeoutSeconds: 0` only for deliberate fire-and-forget. If a waited send times out, inspect the target session history before treating it as delivery failure.

When sending any A2A message (via `sessions_send`, `agentToAgent`, or any inter-agent channel), the sending agent must sign off with its full name and OpenClaw agent id at the end of the message so the recipient knows exactly who sent it:

- Ubi → `— Ubi (main)`
- Cheryl → `— Cheryl (scheduler)`
- Marcos → `— Marcos (marcos)`

## Primary calendars

- **Adriel (personal scheduling):** Google account **`adriellpz@gmail.com`** — default calendar for routines, work blocks, job search, bill-pay reminders, recovery habits, and date planning unless Adriel says otherwise.
- **Ubi (assistant identity):** `ubitheai@gmail.com` is the assistant’s own account (`IDENTITY.md` / `MEMORY.md`); do not confuse it with where Adriel’s life blocks live.

## Rules

- Strict one Trello Scheduled or Routine card to one Google Calendar event. No multi-card calendar blocks.
- Calendar event descriptions for Trello-linked actionable events should contain only that card's Trello URL.
- Trello due dates are close-out deadlines, not schedule times. Calendar time belongs in Google Calendar and on the card only as a calendar reference.
- Normal work and overtime events do not need Trello cards unless Adriel explicitly asks.
- If an actionable calendar-linked event passes and the card is not Done, closed, or moved, ask whether it was done, missed, rescheduled, or left pending.
- If a card is moved to Missed, delete the corresponding Google Calendar occurrence.
- When rescheduling a Trello-linked item, move the existing matching calendar event when possible instead of creating a duplicate.
- If Adriel asks for “no more events today”, “free today”, or equivalent, treat the rest of Adriel’s local day as a hard no-schedule window: remove or move today’s task events, do **not** create replacement events later the same day, and leave affected Trello cards in Reschedule/visible follow-up until a future-day slot is chosen.
- **Cheryl (`scheduler`)** handles scheduling mechanics. **Ubi (`main`)** coordinates Trello and task status.
- **Cheryl (`scheduler`)** must check all visible calendars, including Lora-related/family events, before scheduling and flag conflicts for approval.

## Cheryl daily schedule review defaults

- Review the next 3 days for conflicts, overloaded days, missing dog walks, OT target risk, therapy/date/family conflicts, workout/admin/job blocks that need moving, and decisions Adriel needs to make.
- Use known preferences unless Adriel overrides them: no wakeups before 7 AM, work 7-4, lunch around noon, $500/week extra goal via OT first, daily dog walk if possible, sciatica-safe movement, Planet Fitness workouts, credit-card/admin, job search/web client blocks, wife/date time, and the morning antacid reminder.
- Lora/family calendar events are informational unless Adriel says a specific event affects his availability.
- Create or adjust only safe non-invitation routine blocks when clearly needed. Do not delete personal/recurring events without explicit approval.
- Send Telegram only for important findings, safe changes made, hours prompts, blockers, or decisions; otherwise stay quiet.

## Hours, drive time, and antacid

- Daily hours tracking: compare today's calendar work/OT blocks with `/home/node/.openclaw/workspace/hours_worked.csv` and `/home/node/.openclaw/workspace/hours_worked_summary.md`. If actual hours/lunch/OT are missing or draft after worked OT, ask Adriel for confirmation; do not invent final hours.
- Current pay assumptions for summaries: regular `$31.03/hr`, OT `$46.55/hr`, typical regular day `8` hours.
- For real offsite calendar locations, add a 30-minute popup leave-soon reminder while preserving useful existing reminders when possible. Do not use live location tracking or paid Maps/Routes/Directions APIs without approval.
- Keep the daily `Take antacid` calendar item around 6:55 AM with Trello link `https://trello.com/c/D7bTYXRf`; do not move it earlier unless Adriel asks.
