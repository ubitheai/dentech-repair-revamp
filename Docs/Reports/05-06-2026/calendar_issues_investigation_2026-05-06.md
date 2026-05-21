# Calendar issues investigation — 2026-05-06

Parent card: https://trello.com/c/RguisEgo  
Child card: https://trello.com/c/mSOkm7qr

## Trigger
Adriel moved the investigation child card into Backlog after seeing low-priority items still visible on today's schedule. Backlog cannot be a holding lane, so the child card was moved back to Scheduled as Ubi-owned investigation work with no Adriel calendar event.

## Findings

### 1. Protected items were treated as protected by scheduling, but still looked low priority
The calendar audit treated OT, dog walk, sciatica, swim/workouts, Sunday reset, Work/Lora visibility, and drive buffers as protected constraints. However, several Trello-linked protected cards still had `P3 -` titles or low-priority labels. That made the schedule look like low-priority work was being prioritized even when the intent was accountability/protection.

Root cause: `trello_style_card.mjs` did not explicitly classify OT/dog walk/sciatica/swim/Planet Fitness/Sunday reset as high priority in `priorityName()`.

Fix applied:
- Patched `trello_style_card.mjs` so protected routine/accountability cards get `Priority: High`.
- Patched cover classification so swim/swimming uses the health/routine cover color.
- Updated workflow docs and Cheryl scheduler instructions so protected Trello-linked cards should be visibly high priority, including P1 prefixes for visible cards.

### 2. Existing protected cards had stable P3/P2 prefixes
The title-stability rule intentionally prevents automation from renaming already-prefixed Trello cards. That protected Adriel's card names, but also preserved misleading `P3 -` prefixes on routine/accountability cards.

Fix applied:
- Deliberately renamed current visible protected routine/accountability cards from P2/P3 to P1 where needed.
- Updated their priority labels to `Priority: High`.
- This was a one-off corrective rename due Adriel's explicit complaint; normal title-stability still applies to non-protected cards.

Cards corrected: 21 current Scheduled/visible cards, including dog walks, OT blocks, Planet Fitness, sciatica, Sunday reset, and the money/admin accountability check.

### 3. A real flexible low-priority item remained tonight
`P3 - Organize paperwork` was genuinely low priority and appeared before tonight's P1 resume/Discord work.

Fix applied:
- Moved the Trello card to Reschedule.
- Added a note that the existing calendar event still needs cleanup once Google Calendar OAuth works again.

### 4. Google Calendar OAuth is currently blocking calendar moves/verification
After the earlier priority reorder was applied and verified, later `gog calendar events` calls began failing with:

```text
invalid_grant / Bad Request
```

`gog auth list` still shows `ubitheai@gmail.com`, but Calendar fetches fail while getting the primary calendar.

Visible blocker:
- Trello card: https://trello.com/c/td8sbOVL (`P1 - Refresh Google OAuth`)

Impact:
- I can update Trello state and rules.
- I cannot safely move the remaining calendar event for `Organize paperwork` until Google OAuth is refreshed/fixed.

## Files changed
- `/home/node/.openclaw/workspace/trello_style_card.mjs`
- `/home/node/.openclaw/workspace/trello_calendar_workflow.md`
- `/home/node/.openclaw/workspace-scheduler/AGENTS.md`

## Verification so far
- `node --check trello_style_card.mjs` passed.
- Current protected items were renamed/labeled visibly high priority.
- Two-week deadline dry-run previously returned 0 missing starts / 0 escalations after the first visible fix.

## Remaining blocker
Need Google OAuth refresh before verifying/moving Google Calendar events again:

```bash
gog auth add ubitheai@gmail.com --services gmail,calendar,drive,contacts,docs,sheets
```

Do not paste credentials, tokens, or secrets into Trello/chat.
