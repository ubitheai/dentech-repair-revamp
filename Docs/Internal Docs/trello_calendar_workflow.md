# Trello + Calendar Workflow

Effective: 2026-05-05 UTC

## Source of truth
- Trello is the source of truth for tasks.
- Google Calendar is for scheduling/time blocks/reminders.
- Normal work blocks do not need Trello cards.

## User-visible document rule
If Ubi creates a document, report, checklist, audit, or plan that Adriel is expected to read, it must be uploaded to Google Drive, shared with Adriel, and linked on the relevant Trello card. Do not leave Adriel with only a local workspace path; local paths are for Ubi/internal execution only. Internal implementation notes may stay local if Adriel is not expected to read them.

## Roles
- Cheryl handles calendar scheduling/rescheduling mechanics.
- Ubi handles Trello cards, Trello state, notes, and coordination.

## Trello card ownership/assignment rule
Assign Adriel (`adriellopez1`) to any card where an action item is required from him, especially Scheduled/calendar-linked work. Assign Ubi (`ubitheai1`) to cards Ubi can complete independently. Before Ubi moves a card to Done, Ubi should assign itself if Ubi completed the work. Cards can have both assignees only when both have real action responsibility.

## Trello card title rule
Keep Trello card titles as short as possible without losing meaning. Put details, rationale, examples, links, and acceptance criteria in the description/comments instead of the title.

Every normal open Trello card title should start with a sortable priority prefix:
- `P1 - ` = high priority
- `P2 - ` = medium priority
- `P3 - ` = low priority

Title stability rule: automation may assign the initial priority/hierarchy prefix on first styling/intake, but that first pass must also rewrite any raw long request into a short intent title. Adding only `P1/P2/P3` to a sentence is a failure. After a card already has `P1/P2/P3` or `PARENT -` in its title, automation must not rename it just because priority heuristics, labels, descriptions, or list state change. Keep the card name stable so Adriel can find it; put evolving details/status in descriptions/comments. If a rename is truly needed after first pass, Adriel should request it explicitly or Ubi should do it as a deliberate one-off with a Trello comment.

Complex work rule: when Adriel gives Ubi a complex card that should be broken into linked child items, convert the original card to a parent card and create linked children.
- Parent title format: `PARENT - Title without priority` (no `P1/P2/P3` prefix on the parent).
- Child title format: `P1 - CHILD - Title`, `P2 - CHILD - Title`, or `P3 - CHILD - Title` depending on the child priority.
- Link parent ↔ children using Trello attachments/comments so the relationship is visible without a paid Power-Up.
- Put implementation details/checklists on the children; use the parent for overview/status/rollup.
- Child cards move through the board independently and may each get their own calendar event if scheduled.
- Parent cards are Ubi coordination/rollup items; do not calendar-block the parent unless Adriel explicitly asks for a review block.

The priority prefix is for Trello sorting. Priority labels should still remain on cards as visual tags. Parent cards may still have a priority label/cover for visual context, but their title should not have the `P1/P2/P3` prefix.

Archived/closed Trello cards are historical read-only records by default. Do not edit archived/closed cards during routine audits, cleanup, title normalization, due-date changes, Drive-link backfills, or sweeps unless Adriel explicitly asks to modify that specific archived card. Report archived-card findings on an open/current card or document instead. Every active/open Trello card should also have a Trello start date. Intake/styling should set the start date at the same time priority is applied. Trello due date is the close-out deadline, not the calendar schedule time: set it to 2 weeks after the start date by default. Calendar schedule time belongs in the Google Calendar event and the card's `Calendar time:` description line. Use start/due dates for age/deadline tracking: active items should normally be closed out or consciously rescheduled within a 2-week horizon regardless of priority. Helper: `/home/node/.openclaw/workspace/trello_two_week_deadline_check.mjs` audits/escalates cards approaching or exceeding that horizon.

Examples:
- `P1 - Meal prep chicken today`, not `Meal prep chicken needs to be done today`.
- `P3 - Clean room reset`, not a long sentence about why the room needs cleaning.
- `P2 - Keep Trello titles short`, not a whole rule paragraph in the title.

## Calendar title/description rule
Keep Google Calendar event titles short and plain, with no extra fluff. Calendar descriptions should be minimal: for Trello-linked task events, the description should contain only the Trello card link(s), not long instructions/checklists/status rules. Put details on the Trello card instead.

## Calendar-linked task rule
Actionable calendar items should have a Trello card when practical, and the calendar event description should include the Trello card link. Conversely, every Trello card in **Scheduled** or **Routine** should include a link to its respective Google Calendar event when a calendar event exists. **Scheduled** is for one-off/non-routine timed work; **Routine** is for recurring or repeated routine/accountability items. If the card is explicitly Ubi-only/no-calendar, note that on the Trello card instead of creating a calendar event.

Strict 1:1 relationship: one actionable Scheduled/Routine Trello card ↔ one Google Calendar event. Calendar descriptions contain only the Trello URL; Trello descriptions/comments hold the calendar event link/time plus details. Do not use multi-card calendar blocks; split them into one event per Trello card.

Examples that should have Trello cards:
- Dog walk, including recurring dog walks
- Sciatica routine
- Workouts
- Therapy/date/family follow-through blocks
- Admin/money blocks
- Job search/application blocks, but these are one-off Scheduled work, not Routine
- Web client/SP Tech blocks
- Sunday reset
- Submit Timesheet

Examples that usually do not need Trello cards:
- Normal Work blocks
- Overtime/OT blocks: Adriel clarified on 2026-05-08 that overtime needs calendar items only, not Trello items
- Lora's blocks/events, which are informational only unless Adriel explicitly says a specific Lora/family event affects his availability
- Pure informational/non-action calendar holds
Reschedule rule: when rescheduling a calendar-linked task, move/update the existing Google Calendar event whenever it exists. Do **not** create a replacement event and leave the old one behind. Only create a new event if no matching existing calendar event can be found; if a duplicate was accidentally created, delete/clean up the duplicate and keep the original event identity/link when practical.

Gap-fill / priority-bump rule: when items are removed from a day and meaningful calendar time opens up, analyze active Trello priorities and move up suitable high-priority items instead of leaving the gap unused. New or existing high-priority items should be scheduled in the soonest realistic slot; if a P1 item comes in and the day only has lower-priority flexible items, bump P2/P3 items later so Adriel is completing the highest-priority items he can. Calendar scheduling reviews must also check for lower-priority flexible items placed before higher-priority flexible items on the same day and reorder them when safe. Routine/health/accountability items have protected high priority and should not be bumped unless Adriel explicitly says otherwise. Protected Trello-linked routine/accountability cards should be visibly marked high priority — both priority label and, for current/future visible cards, `P1 -` title prefix — so they do not look like low-priority work on the calendar/Trello. Work, overtime calendar blocks, dog walk, sciatica, swimming/workouts, and Sunday reset may be treated as protected constraints rather than simple low-priority items. Lora visibility blocks are informational only and should not be treated as conflicts/protected constraints unless Adriel explicitly says a specific Lora/family event affects his availability; once he does, treat that specific family constraint as a hard scheduling input. Before saying a requested plan is scheduled/confirmed, check Trello-linked scheduled cards and available Google Calendar events for same-day conflicts, then either update the actual existing calendar event(s) or tag @adriellopez1 with the concrete blocker/proposed move plan. Do not say “scheduled” if calendar access is blocked or if a known Trello-visible conflict remains unresolved. Lower-priority items should still be rescheduled within a 2-week horizon whenever possible so they do not disappear indefinitely. Respect Adriel's time boundaries: work/job/client/admin tasks should hard-stop by 8:00 PM local; non-work/downtime/home tasks may be scheduled until 9:00 PM local when appropriate. Use strict 1:1 Trello↔Calendar links for any moved-up or bumped tasks.

## Completion handling
When a calendar-linked event passes and the Trello card is not done/closed/moved, Ubi should ask Adriel what happened instead of guessing.

Done review due-date rule: when a card is moved to Done or Adriel marks it complete, update the Trello due date to 24 hours from that completion/Done moment. Done is Adriel's review lane, so this due date means "review/clear from Done within 24 hours," not the original work deadline. Adriel marking complete is authoritative: leave the Trello complete flag alone and do not unmark, reopen, move, or second-guess it unless Adriel asks.

Options:
- Done/completed: Ubi may move Trello card to the Done column when Ubi believes work is finished, with notes/evidence. Ubi must not archive/close/mark cards as completed; Adriel reviews Done and decides final completion/archival. If Adriel marks a card complete, that is an explicit completion signal: keep it complete and do not run cleanup that changes `dueComplete` back to false. Proactive sweeps must not move **Scheduled** cards to Done on their own. For Scheduled/calendar-linked work, move to Done only when Adriel explicitly answers Done/marks complete, or when Ubi personally completes the actual requested outcome and leaves evidence. Do **not** move a Scheduled card to Done merely because a plan, handoff doc, research note, local migrated status, or internal checklist says done. If the card has a future Calendar time, `next step`, `need`, `follow-up`, `implementation`, `planning`, or a prior correction saying it was wrongly moved to Done, it stays Scheduled until the actual user-requested outcome is implemented or Adriel explicitly confirms it is done. Plex media stack/orchestrator cards are a known example: planning docs are not implementation completion. Calendar trimming uses **OR logic**: trim the matching calendar event when either (a) the card is moved to Done, **or** (b) Adriel marks it completed. Both conditions do **not** need to be true. If either completion signal happens before the calendar block ends, shorten the matching calendar event so it ends at the next rounded-up 5-minute mark after completion, freeing remaining time for priority bump/gap-fill analysis. Helper: `/home/node/.openclaw/workspace/trello_done_adjust_calendar.mjs <cardShortLinkOrId> [completedAtIso]`. If shortening would make the event end before it starts, ask Adriel/tag him for clarification instead of guessing.
- Missed: move Trello card to Missed and delete the corresponding Google Calendar event/occurrence. This means the plan was right, but Adriel did not do it; the missed occurrence should no longer remain on the calendar.
- Reschedule: move Trello card to Reschedule while Cheryl moves/updates the existing calendar event to the new time; once rescheduled, Ubi moves/keeps the card in Scheduled with the updated link/time. Do not recreate duplicate calendar events when the original event exists.
- Leave pending/partial: add a note and keep it active.

## Current Trello columns
- Backlog
- Scheduled
- Routine
- Adriel Focus
- Blocked
- Done
- Missed
- Reschedule

Adriel Focus rule: this is Adriel's manual “actively working right now” lane. Ubi/automation must not place cards into Adriel Focus, move cards out of Adriel Focus, move Adriel Focus cards to Done/Blocked/Scheduled/Reschedule, or otherwise alter that lane unless Adriel explicitly asks for that exact move. Completing Ubi work on an Adriel Focus card means comment with evidence and leave the card in Adriel Focus for Adriel to move. If Ubi accidentally moves a card out of Adriel Focus, treat it as a violation, restore the card to Adriel Focus if that is clearly reverting Ubi's own mistake, and leave an RCA comment.

Note: `Due Today` was folded into `Scheduled` on 2026-05-06. Use `Scheduled` for all calendar-linked/timed work, including items happening today. Priority prefixes and calendar times determine near-term urgency; Trello due dates are 2-week close-out deadlines, not schedule times.

Note: `Waiting for Adriel` was folded into `Blocked` on 2026-05-05. Use Blocked for tasks waiting on Adriel, credentials, approvals, external setup, or any other blocker.

Backlog/Blocked hygiene rule: do not let cards sit in Backlog or Blocked. Backlog cards must be triaged into Scheduled, Routine, Missed/Reschedule, Blocked, or Done with a concrete next action/evidence. Use Done from Backlog/Blocked only when the actual requested outcome is complete and visible; migrated `Status: done`, old local confirmations, plans, notes, or handoff docs are not enough. If Ubi can resolve a Backlog/Blocked card safely, resolve it. If it needs Adriel's attention/approval/PC/credentials, create a concrete Google Calendar block for Adriel, link the Trello card in the event, set the card due date, and move it to Scheduled until that block happens.

Backlog triage enforcement: the proactive sweep (every 2h) is the primary Backlog triage mechanism. Each pass must scan ALL open Backlog cards and advance every one of them. If a card is found in Backlog during consecutive sweep passes without advancement or escalation, the sweep should flag it to @adriellopez1 as a possible oversight.

Backlog intake rule: if Adriel creates a card in Backlog or moves an existing card back to Backlog, Trello intake must queue that as actionable for Ubi. This catches both new work and “this is not done” corrections instead of treating Backlog moves as passive board housekeeping.

Trello intake follow-through rule: it is not enough for Trello intake to merely acknowledge or queue a board change. Mentions/card moves must either be handled immediately by deterministic tooling when safe, or escalated into a concrete Ubi follow-up with visible state. Current recommended path: Trello webhook → `/home/node/.openclaw/workspace/trello_bridge/server.mjs` → durable pending queue + authenticated OpenClaw `/hooks/wake`. The bridge also runs a deterministic Trello API fallback poll so public webhook route failures do not silently lose changes.

Trello comment reply rule: when Ubi replies to a Trello comment from Adriel, include `@adriellopez1` in the Trello comment so he is explicitly notified/tagged. This applies to normal comments and @mentions. Do not over-tag on purely internal/system comments that are not replies to Adriel.

Trello noise rule: do not add “handled/no change/no trim needed” comments after routine completions when nothing actually changed. Comment only when something changed, evidence/link/context is useful, or Adriel needs a decision. The calendar-trim helper may still comment when it actually shortens a matching calendar event.

Ubi-only task rule: if Adriel says a task is for Ubi to track/handle and should not be on his calendar, keep it in Trello/chat only. Do not create Google Calendar events for Ubi-internal tracking unless Adriel explicitly asks.

## 2026-05-05 audit
Ubi applied the rule across calendar events from 2026-05-05 through 2026-05-17:
- 39 actionable calendar events linked to Trello cards.
- 17 Trello cards created for calendar events that were missing cards.
- 0 missing Trello links after verification.
- Removed remaining standalone `Ubi Plan: $500 extra / 11 OT hours target` calendar block because it is not an actionable task and Adriel already said to remove that class of block.
