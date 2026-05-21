---
name: trello-gateway
description: Reference for the Trello Gateway — a Docker container that holds all Trello credentials. Use when agents need gateway operations, sign-off enforcement, per-agent auth, or transition rules. Covers all operations, agent move rules, and what the gateway blocks.
---

# Trello Gateway

## What it is

A standalone Docker container (`trello-gateway`) running `trello_gateway.mjs` on port 18792. It holds ALL Trello API credentials — the main OpenClaw container has ZERO Trello creds.

Agents import `trello_gateway_module.mjs` and call the gateway over HTTP. Every write is validated, authorized, logged, and the agent never sees raw API keys.

**Gateway URL:** `http://trello-gateway:18792` (Docker DNS, set via `TRELLO_GATEWAY_URL` env var)
**Gateway auth key:** Set via `TRELLO_GATEWAY_KEY` env var

## How Agents Use It

```js
import { gw, comment, moveCard, getCard, styleCard } from './trello_gateway_module.mjs';

// Read
const card = await getCard('abc123', 'name,idList,labels');
const lists = await gw('board_lists');
const results = await search('Keeper Security');

// Write (sign-off auto-appended, transitions validated)
await comment('abc123', { text: 'This needs review' });
await moveCard('abc123', 'Done');
await gw('set_cover', 'abc123', { color: 'blue' });
await gw('add_label', 'abc123', { labelId: '69f96ab0e67b9f413a721042' });
```

## Sign-Off Enforcement

The gateway **automatically appends** the agent's sign-off to every comment if missing. Agents don't need to write it themselves.

| Agent | Sign-Off |
|-------|----------|
| marcos | `— Marcos (marcos)` |
| main (Ubi) | `— Ubi (main)` |
| scheduler (Cheryl) | `— Cheryl (scheduler)` |

## Per-Agent Auth

Each agent posts as their own Trello account. The gateway's per-agent credentials are stored ONLY in the gateway container's `.env` — never in this container.

| Agent | Gateway Container Env Vars | Trello Account |
|-------|---------------------------|----------------|
| marcos | `TRELLO_API_KEY_MARCOS` + `TRELLO_API_TOKEN_MARCOS` | marcostheai |
| main | Falls back to shared `TRELLO_API_KEY` | ubitheai1 |
| scheduler | `TRELLO_API_KEY_SCHEDULER` + `TRELLO_API_TOKEN_SCHEDULER` | ubitheai1 (until set) |
| system | `TRELLO_API_KEY_SYSTEM` + `TRELLO_API_TOKEN_SYSTEM` | Separate system account |

## Allowed Operations

### Read (no restrictions)
`board_lists`, `list`, `get`, `comments`, `search`, `get_labels`

### Write (validated)
`move`, `comment`, `update`, `set_cover`, `add_label`, `remove_label`, `add_member`, `remove_member`, `create_label`, `update_label`, `set_custom_field`, `board_custom_fields`

## What the Gateway Blocks

- **Archive:** Always rejected for all agents
- **Adriel Focus:** Move operations blocked — agents cannot move cards **to or from** Adriel Focus. But agents can **comment, style, and update custom fields** on cards already in Adriel Focus.
- **Archived cards:** Read-only — no writes allowed
- **Unlisted transitions:** Checked against `trello_transition_matrix.csv`
- **No direct Trello API access from this container:** All Trello operations must go through the gateway

## Agent Move Rules

| Agent | From | To |
|-------|------|----|
| marcos | Blocked, Scheduled, Backlog, Done, Missed, Routine, Reschedule | Blocked, Backlog, Done, Scheduled |
| main | Any | Any |
| scheduler | Scheduled, Reschedule, Routine | Scheduled, Reschedule, Routine |
| system | Any (broad automation) | Any |

**system agent** is used by automated scripts (overdue reminders, done calendar trim, missed calendar deletion, reschedule handler, queue worker). System posts automated comments using separate Trello credentials — distinguished from human-initiated agent actions.

## Security Model

- **No Trello credentials in this container** — the gateway container holds all API keys and tokens
- **Network-level:** Main container has NO credentials to leak; direct `api.trello.com` calls fail with auth errors
- **Gateway auth:** Bearer token (`TRELLO_GATEWAY_KEY`) authenticates the agent to the gateway
- **Per-agent auth:** Gateway maps `agentId` → specific Trello credentials, so each agent posts as its own account
- **Audit:** Every operation logged with agentId, operation, cardId, timestamp, and unique requestId

## @Mention Routing (Bridge-Level)

When someone @-mentions a Trello account in a card comment, the webhook bridge routes the event to the corresponding agent. Agents communicate Trello-related coordination via @-mentions on cards rather than A2A messaging.

| Trello Username | Routes To | Agent ID |
|----------------|-----------|----------|
| `@marcostheai` | Marcos | `marcos` |
| `@ubitheai1` | Ubi | `main` |
| `@cheryltheai` | Cheryl | `scheduler` |
| No mention or unknown | Ubi (default fallback) | `main` |

**Not routeable:** `@systemworker` (system automation account) — posts automated comments (overdue, calendar actions) but has no agent session and isn't woken by @-mentions.

**Self-trigger prevention:** The bridge filters out events authored by bot Trello accounts (`ubitheai1`, `marcostheai`) to prevent infinite loops when agents post comments.

## Gateway Auto-Restart

The gateway runs in Docker (`trello-gateway` / `openclaw-trello-gateway-1`) with `restart: unless-stopped`. On OpenClaw startup, `trello-gateway-start` hook only checks `GET /healthz` — it does not start an in-container copy. Overdue card detection runs inside the gateway (every 15 min).

## Transition Matrix

Card move validation uses `trello_transition_matrix.csv` (inside the gateway container at `/app/trello_transition_matrix.csv`). The matrix defines 35 allowed and 21 forbidden transitions per agent. Self-moves, Adriel Focus transitions, and archive are forbidden for all agents.
