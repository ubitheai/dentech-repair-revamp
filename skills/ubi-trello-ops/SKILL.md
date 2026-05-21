---
name: ubi_trello_ops
description: Use when handling Trello cards on Adriel's Ubi Command Board — creating, moving, styling, commenting, or triaging cards; processing webhook intake events (new cards, list moves, comments, completions); running Backlog sweeps; or deciding list placement and Done/Scheduled/Blocked status. All Trello operations route through the containerized gateway.
---

# Ubi Trello Operations

**Agent:** Ubi = id `main` — highest-privileged agent on the board (can move from/to any list).

## Architecture Overview

```
Trello Webhook → Bridge (server.mjs, port 18990) → queueActionable()
                                                     ├─ Queue Worker → handle_reschedule.mjs / trello_done_adjust_calendar.mjs / trello_missed_adjust_calendar.mjs
                                                     └─ wakeOpenClaw() → Ubi (main) or Marcos (marcos)

Ubi Code → Gateway Module → HTTP → Gateway Container (trello-gateway:18792) → Trello API
          (trello_gateway_module.mjs)          (separate Docker container, no creds here)
```

- All Trello credentials live in the `trello-gateway` Docker container — this container has ZERO Trello API keys
- Ubi talks to the gateway via `http://trello-gateway:18792` (Docker DNS, set via `TRELLO_GATEWAY_URL` env var)
- The gateway validates every write operation (transition matrix, agent rules, Adriel Focus block, archive block)
- Gateway auto-appends A2A sign-off to comments: `— Ubi (main)`

## A2A Sign-Off Rule

All inter-agent messages must end with the sender's sign-off:
- **Ubi** → `— Ubi (main)`
- **Marcos** → `— Marcos (marcos)`
- **Cheryl** → `— Cheryl (scheduler)`

The gateway auto-appends sign-off to Trello comments if missing. Agents don't need to write it themselves.

## How Ubi Calls Trello

```js
import { gw, comment, moveCard, getCard, styleCard } from './trello_gateway_module.mjs';

// Read
const card = await getCard('abc123', 'name,idList,labels,due,start');
const lists = await gw('board_lists');
const results = await search('query');

// Write (validated by gateway)
await comment('abc123', { text: 'This is my finding' });
await moveCard('abc123', 'Done');
await gw('set_cover', 'abc123', { color: 'blue' });
await gw('add_label', 'abc123', { labelId: '69f96ab0e67b9f413a721042' });
```

Ubi's gateway requests use `agentId: 'main'` → falls back to shared `ubitheai1` credentials.

## Event Handling Pipeline

The system is **100% event-driven** via Trello webhooks. Zero cron jobs. No polling sweeps.

### Bridge classification

When Trello sends a webhook, the bridge (`trello_bridge/server.mjs`):

1. **Filters** — Discards events from bot accounts (`ubitheai1`, `marcostheai`) to prevent self-trigger loops. Discards `dueComplete` and `deleteCard` (Adriel's completion flow).
2. **Classifies** — Maps to an event kind (createCard, commentCard, updateCard-idList, etc.)
3. **Queues** — Writes actionable events to `actionable_pending.jsonl` for the queue worker
4. **Wakes** — For events needing agent judgment, calls `wakeOpenClaw()` to route to Ubi or Marcos

### @Mention routing

When someone @-mentions a Trello account in a comment, the bridge routes to the corresponding agent:

| Trello Username | Routes To | Agent ID |
|----------------|-----------|----------|
| `@ubitheai1` | Ubi | `main` |
| `@marcostheai` | Marcos | `marcos` |
| `@cheryltheai` | Cheryl | `scheduler` |
| No mention or unknown | Ubi (fallback) | `main` |

`@systemworker` (system automation account) is NOT routeable — it posts automated comments but has no agent session. Agents communicate Trello coordination via @-mentions on cards rather than A2A messaging.

### Queue worker automation

The queue worker (`trello_queue_worker.mjs`) dequeues events from `actionable_pending.jsonl` every 30s and spawns deterministic handlers:

| Event Kind | Handler | Action |
|------------|---------|--------|
| `trello_card_moved_to_reschedule` | `handle_reschedule.mjs` | Finds next free GCal slot, creates/updates event, moves to Scheduled. Routine cards without tomorrow match go to Missed/Routine. |
| `trello_card_moved_to_done` | `trello_done_adjust_calendar.mjs` | Trims linked GCal event to completion time, sets 24h review due |
| `trello_card_moved_to_missed` | `trello_missed_adjust_calendar.mjs` | Deletes linked GCal event entirely |
| Everything else | Mark handled | Bridge handles agent wake separately |

### What wakes Ubi

The bridge calls Ubi for events that need judgment:

| Trigger | Why Ubi |
|---------|---------|
| Card created in Backlog | Triaging new intake |
| Card moved to Backlog | Reprioritization |
| Comment with `@ubitheai1` | Directly addressed |
| Generic comment | May need response |
| Card moved to Blocked | Check if Ubi can unblock |
| Card created anywhere | May need triage |

### What does NOT wake Ubi

| Trigger | Why Not |
|---------|---------|
| Card moved to Reschedule | Queue worker handles deterministically |
| Card moved to Done | Queue worker handles calendar trim |
| Card moved to Missed | Queue worker handles calendar deletion |
| Card moved to other lists | Event is for bridge/tracking only |
| `dueComplete` toggle | Discarded — Adriel's completion flow |
| Card deleted/archived | Discarded — audit decision |
| Audit events (rename, desc change, attachments) | Logged silently |

## Active Scripts

All live under `scripts/trello/active/`:

| Script | Purpose | Runs As |
|--------|---------|---------|
| `trello_gateway_module.mjs` | Gateway client library — agents import this | Imported by all scripts |
| `trello_queue_worker.mjs` | Dequeues events, spawns handlers | Hook-started (port 18990 companion) |
| `handle_reschedule.mjs` | Finds next free slot, creates/updates GCal event | Spawned by queue worker |
| `trello_done_adjust_calendar.mjs` | Trims GCal event on card Done | Spawned by queue worker |
| `trello_missed_adjust_calendar.mjs` | Deletes GCal event on card Missed | Spawned by queue worker |
| Gateway overdue timer | Flags Scheduled cards past due (comments as `systemworker`) | Built into `trello-gateway` container only (every 15 min); standalone `check_overdue_cards.mjs` removed 2026-05-16 |
| `cron_lock_cleanup.mjs` | Removes stale lock files | Standalone (rarely needed) |
| `trello_comment.mjs` | CLI for posting comments via gateway | Ad-hoc |

## Archived Scripts

All 8 Trello maintenance/polling scripts were archived (`scripts/archive/2026-05-15/`):

| Archived Script | Replaced By |
|----------------|-------------|
| `trello_style_card.mjs` | Gateway module `styleCard()` — agents style inline when they touch a card |
| `trello_assign_ownership.mjs` | Merged into `styleCard()` ownership heuristics |
| `trello_two_week_deadline_check.mjs` | Agents escalate as needed — no sweeps |
| `trello_cover_audit.mjs` | Cards styled when agents touch them |
| `trello_orphaned_calendar_cleanup.mjs` | Done handler trims on completion, no orphan sweep needed |
| `trello_recent_actions_poll.mjs` | Bridge internal poll fallback covers webhook misses |
| `trello_consolidated_maintenance.mjs` | Queue worker has self-restart; lock cleanup → tiny standalone |


## List Definitions & Ownership

| List | Purpose | Owner | Notes |
|------|---------|-------|-------|
| **Adriel Focus** | Adriel's manual active-work lane | **Adriel** | **Protected** — gateway hard-blocks ALL agent moves to/from this list. Agents CAN comment, style covers, and update custom fields on cards already in it. |
| **Scheduled** | Timed work with calendar blocks | Cheryl (calendar) + Adriel (execution) | Cards have linked GCal events via "Calendar Link" custom field. Overdue detection runs every 15 min. |
| **Routine** | Recurring/accountability items | Cheryl | Lora dates, dog walks, workouts, etc. |
| **Backlog** | Untriaged work intake | Ubi | Must be cleared every proactive sweep. Not a parking lot. |
| **Blocked** | Concrete external blockers | Ubi/Adriel | Only for missing access, approval, input. Ubi attempts unblock first. |
| **Reschedule** | Temporary holding — calendar reschedule | **Cheryl** (via handler) | Queue worker auto-handles: finds new slot, updates GCal, moves card. |
| **Done** | Completed work awaiting Adriel review | Ubi (moves in), Adriel (archives) | Evidence required. Never archive or `dueComplete`. |
| **Missed** | Missed calendar blocks | Cheryl (via handler) | Queue worker auto-handles: deletes linked GCal event. |

## Allowed Transitions

Ubi may execute these moves. All others require Adriel explicit approval.

| From | To | Condition |
|------|-----|-----------|
| Backlog | Blocked | Concrete external blocker documented in comment |
| Backlog | Done | Ubi personally completed the outcome with evidence |
| Backlog | Reschedule | Actionable for Adriel — handler finds slot, creates GCal event, moves to Scheduled |
| Scheduled | Done | Adriel explicitly marks Done OR Ubi personally completed |
| Any | Blocked | Blocker documented |
| Any | Done | With evidence |
| Any | Reschedule | Ubi moves to trigger automated reschedule handler (finds slot, creates event, moves to Scheduled) |

**Forbidden (gateway hard-blocks):**
- Any move to/from **Adriel Focus**
- Any direct move to **Scheduled** (must go through Reschedule)
- Any archive/close operation
- Setting `dueComplete=true`

## Card Style Rules

Use `styleCard()` from the gateway module — it handles cover color, priority labels, and ownership in one call:

```js
import { styleCard } from './trello_gateway_module.mjs';
await styleCard(cardId);
```

Style behavior:
- **Titles**: Short, intent-focused. `P1 -`, `P2 -`, `P3 -` prefixes.
- **Cover colors**:
  - Red = Needs Adriel/Access
  - Orange = Money/Admin/OT
  - Yellow = Job Search
  - Green = Health/Routine
  - Blue = Home/Family
  - Purple = Ubi/Systems
  - Sky = Client/SP Tech
  - Pink = Relationship/Date
- **Priority labels**: Red = High, Yellow = Medium, Green = Low.
- **Ownership heuristics**: Cards matching Ubi keywords → assign Ubi; cards mentioning Adriel directly → assign Adriel.

## Custom Fields

Two custom fields are set on cards:

| Field | Type | Purpose | Set By |
|-------|------|---------|--------|
| **Time Needed** | Number (minutes) | Override default 30-min event duration. Clamped to 15-120. | Agents or Adriel |
| **Calendar Link** | Text/URL | GCal event URL for linked calendar blocks. | Auto-populated by reschedule handler |

## Backlog Triage Rules (Proactive Sweep)

Every Backlog pass must advance each card:

1. **Actionable for Adriel** → Move directly to **Reschedule**. The reschedule handler will auto-find a slot, create the GCal event, and move to Scheduled. No need to contact Cheryl for scheduling.
2. **Ubi can complete safely** → Do it, comment evidence, move to Done
3. **Blocked externally** → Move to Blocked with blocker in comment
4. **Obsolete** → Move to Done with note
5. **No path forward** → Comment `@adriellopez1` with gating question

Do not leave cards in Backlog across consecutive passes without escalation.

## Done Rules

- Before moving to Done, verify the **actual user-requested outcome** is complete
- Ubi may move finished work to Done with evidence
- **Never** archive, close, or set `dueComplete=true`
- If Adriel marks a card complete, leave it. Do not unmark.
- The Done handler automatically trims the linked calendar event to completion time

## Archive Rules

- Archived/closed cards are historical read-only unless Adriel explicitly asks
- The gateway rejects ALL writes to archived cards
- Do not update archived cards during audits or sweeps

## Reschedule Workflow (Event-Driven)

**Ubi does not handle reschedule events.** The flow is automatic:

**Ubi's job:** If a card needs a calendar slot (e.g. after triage in Backlog, or Adriel requests), move it to **Reschedule** and the handler does the rest. No need to contact Cheryl for individual scheduling requests.

1. Card moves to Reschedule (by Adriel, by Ubi for scheduling, or by the bridge for overdue)
2. Queue worker spawns `handle_reschedule.mjs`
3. Handler finds next free GCal slot (respecting work caps, address buffers, block limits, Sunday skip)
4. Creates/updates the calendar event
5. Sets "Calendar Link" custom field
6. Moves card to Scheduled or Missed
7. Escalates if no slot found within 14 days (tags `@ubitheai1 @adriellopez1`)

Ubi only gets involved if the handler escalates for no-slot.

## Source of Truth

- **Trello is the source of truth** for task state, priority, and list placement
- Leave audit trails on cards with concrete status, evidence, blockers, next steps
- If a Trello outcome is discussed outside Trello, update the card in the same handling pass
- Do not duplicate routine Trello housekeeping to chat
- Google Drive reports linked on Trello cards (see `ubi-workspace-file-hygiene`)
