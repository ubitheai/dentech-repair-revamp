# Calendar ↔ Trello reconciliation — week of 2026-05-05

Run: 2026-05-05 UTC

Scope: Google Calendar events from 2026-05-05 through 2026-05-10 and Trello Ubi Command Board open cards.

## Findings
Initial audit found real mismatches:
- Backlog was not empty: `Include drive time in calendar` still sat in Backlog even though drive-time buffers had been implemented.
- `Plex media manager/orchestrator agent plan` was still Scheduled even though the planning handoff had already been created/verified.
- `Upload review docs to drive so a link can be shared` was Scheduled but not linked from a current calendar event.
- `Confirm today’s actual hours / OT after work` was Due Today but had no calendar confirmation event.
- The earlier API/access unblock block had been rescheduled, but related card due dates/links were not fully reconciled.

## Fixes applied
- Moved `Include drive time in calendar` to Done.
- Moved `Plex media manager/orchestrator agent plan` to Done.
- Added `Upload review docs to Drive / share link` to the Wed May 6 API/access setup calendar event and set its Trello due date to that block.
- Created `Confirm actual hours / OT` calendar event for Tue May 5 3:30–3:45 PM with Trello link.
- Commented on relevant Trello cards with their calendar event links.
- Re-verified Backlog is empty.

## Post-fix counts
- Calendar events in scope: 39
- Open Trello cards: 62
- Backlog: 0
- Scheduled: 49
- Due Today: 3
- Blocked: 0
- Done: 10
- Missed: 0
- Reschedule: 0

## Remaining non-issue
The verifier reported three cards dated Monday 2026-05-11 (`Dog walk`, `Submit Timesheet`, `35-min sciatica routine`) because their UTC due dates fall just outside the Tue–Sun reconciliation scope. Those are next-week items and were not treated as current-week errors.
