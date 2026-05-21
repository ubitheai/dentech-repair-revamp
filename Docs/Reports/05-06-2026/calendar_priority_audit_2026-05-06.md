# Calendar priority audit — 2026-05-06

Scope: current calendar from Wed May 6 afternoon through Sun May 10, using Trello-linked events and Trello priority labels/titles.

## Why this happened
The priority-bump rule existed, but recent manual/reschedule work preserved some older calendar order instead of re-sorting the day after every change. Some protected blocks also have low-looking card titles/labels, which made the calendar look worse than it was.

Protected constraints were not treated as normal low-priority work:
- Work / Lora visibility
- Drive buffers
- OT/accountability blocks
- Dog walk
- Sciatica
- Swim / Planet Fitness / workouts
- Sunday reset

## Fixes made

### Thu May 7
- Deleted the future calendar event for `Investigate Plex delegation` because that card is Done/documented.
- Moved `Update tax deductions` earlier: Thu 9:45–10:15 AM.
- Moved `Plex media stack plan` after higher-priority items: Thu 7:20–7:35 PM.
- Ordered evening as:
  - Upload therapy transcripts — 6:30–7:00 PM
  - Find lost speaker — 7:00–7:20 PM
  - Plex media stack plan — 7:20–7:35 PM
  - Credit/admin check — 7:35–8:00 PM
- Moved `Xfinity admin` to Sunday so Thursday P1 items could happen before lower-priority admin.

### Sat May 9
Kept protected Planet Fitness/drive buffers first, then reordered flexible work so P1 items happen before P2/P3 items:
- Versapay review — 11:30 AM–12:10 PM
- Enable Sheets API — 12:10–12:20 PM
- Configure GitHub CLI — 12:20–12:30 PM
- Review Reveal QA draft — 12:30–12:50 PM
- Review Termgrid QA draft — 12:50–1:10 PM
- Order HPG buckle — 1:10–1:20 PM
- Unblock Ubi profile photo — 1:20–1:35 PM
- Trip friends convo — 1:35–2:05 PM
- Configure Ubi backups — 2:05–2:25 PM
- Activate Ollo — 2:25–2:40 PM
- Move SP Tech to GitHub — 2:40–3:00 PM
- Route-based drive times — 3:00–3:30 PM
- Kali sand — 3:30–3:40 PM

### Sun May 10
- Moved `Review SP Tech page` before `SP Tech outreach`.
- Ordered:
  - Review SP Tech page — 11:00–11:30 AM
  - Xfinity admin — 11:30 AM–12:30 PM
  - SP Tech outreach — 12:30–1:30 PM
  - Job search + applications — 1:30–2:30 PM

## Rule updated
Updated Ubi/Cheryl rules so calendar reviews must check for lower-priority flexible items scheduled before higher-priority flexible items on the same day, and reorder when safe.

Updated files:
- `/home/node/.openclaw/workspace/trello_calendar_workflow.md`
- `/home/node/.openclaw/workspace-scheduler/AGENTS.md`

## Verification
After reordering, the priority audit found:

```json
{
  "issueCount": 0,
  "issues": []
}
```

No duplicate calendar events were created; existing calendar events were updated/moved.
