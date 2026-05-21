# Trello Production Architecture — Droplet Reference

**Last updated:** 2026-05-16 (handlers, bridge queue, calendar fixes)  
**Droplet:** `134.209.38.222` (DigitalOcean)  
**Public HTTPS:** `https://ai.sonofwolf.org` (Caddy on host)  
**Compose project:** `/home/deploy/openclaw` (`docker compose`, network `openclaw_default`)

This document is the **operational source of truth** for how Trello automation runs in production. It supersedes root-on-host and `/usr/local/bin` instructions in older docs when they conflict.

For event-level behavior (webhook kinds, queue worker, reschedule handler), see [`trello_bridge_event_map.md`](trello_bridge_event_map.md). For gateway design rationale, see [`trello_gateway_proposal.md`](trello_gateway_proposal.md).

---

## 1. System overview

```
Internet (Trello webhooks)
    │
    ▼
https://ai.sonofwolf.org/trello?token=…
    │  Caddy on host (134.209.38.222)
    ▼
127.0.0.1:18990  ──►  trello-bridge (server.mjs)
                           │
                           ├─► queue worker / handlers (deterministic scripts)
                           └─► wakeOpenClaw() → OpenClaw agents (Ubi, Marcos)

Agent scripts & queue worker
    │
    ▼
http://trello-gateway:18792  (Docker DNS, POST + Bearer GATEWAY_KEY)
    │
    ▼
trello-gateway container (trello_gateway.mjs)
    │  validates transition matrix + agent rules
    │  uses per-agent Trello credentials when agentId passed
    ▼
https://api.trello.com/1/…
```

**Security model:** The main OpenClaw container and trello-bridge **do not** have `TRELLO_API_KEY` / `TRELLO_API_TOKEN` in process env. Only the gateway container holds Trello credentials.

---

## 2. Containers, DNS, IPs, and ports

### 2.1 Docker network

All services use bridge network **`openclaw_default`**.

| Logical name | Container name | Docker DNS name | Typical container IP* | Role |
|--------------|----------------|-----------------|----------------------|------|
| OpenClaw gateway | `openclaw-openclaw-gateway-1` | `openclaw-gateway` | `172.18.0.3` | Main agent runtime, publishes host ports |
| Trello gateway | `openclaw-trello-gateway-1` | **`trello-gateway`** | `172.18.0.2` | Holds Trello creds, validates API ops |
| Trello bridge | `openclaw-trello-bridge-1` | *(none — shared network)* | same stack as OpenClaw | Webhook intake, queue |
| GitHub PR bridge | `openclaw-github-pr-bridge-1` | shared network | — | PR webhooks |

\*Container IPs can change after recreate; **always use Docker DNS names** for service-to-service calls, not hard-coded IPs.

### 2.2 Port map (what to use where)

| Port | Bind (host) | Service | Use this URL from… |
|------|-------------|---------|-------------------|
| **18792** | `127.0.0.1:18792` → gateway | **Trello Gateway** | **Containers:** `http://trello-gateway:18792` · **Host SSH:** `http://127.0.0.1:18792` |
| 18789 | `127.0.0.1:18789` | OpenClaw gateway | `http://127.0.0.1:18789` (host) or in-container loopback |
| 18790 | `127.0.0.1:18790` | OpenClaw bridge | Internal |
| **18990** | `127.0.0.1:18990` | **Trello bridge** (in OpenClaw net ns) | **Caddy →** `127.0.0.1:18990` · **Public:** `https://ai.sonofwolf.org/trello?token=…` |
| 19091 | `127.0.0.1:19091` | GitHub PR bridge | `https://ai.sonofwolf.org/github-pr…` |
| 8788 | `127.0.0.1:8788` | Gmail watch (gog) | Host/Caddy only |

**Common mistakes**

| Wrong | Why | Correct |
|-------|-----|---------|
| `http://127.0.0.1:18792` from another container | Host loopback ≠ container network | `http://trello-gateway:18792` |
| `http://172.18.0.2:18792` in scripts | IP changes on recreate | `http://trello-gateway:18792` |
| Gateway listening only on `127.0.0.1` inside its container | Breaks cross-container access | `BIND=0.0.0.0` (see §5) |
| `/usr/local/bin/trello_gateway.mjs` | Legacy; not used in Docker deploy | `/app/trello_gateway.mjs` in gateway container |

### 2.3 trello-bridge network mode

`trello-bridge` uses `network_mode: service:openclaw-gateway`. It shares the OpenClaw gateway’s network namespace:

- Bridge listens on **`0.0.0.0:18990`** inside that namespace (compose sets `PORT=18990`).
- Host publishes **18990** on `openclaw-openclaw-gateway-1`, so Caddy on the host can reverse-proxy to the bridge.
- Bridge reaches the gateway via **`http://trello-gateway:18792`** (Docker DNS on `openclaw_default`, not via localhost).

---

## 3. Environment variables

### 3.1 Main stack (`/home/deploy/openclaw/.env`)

| Variable | Example / note |
|----------|----------------|
| `TRELLO_GATEWAY_URL` | `http://trello-gateway:18792` |
| `TRELLO_GATEWAY_KEY` | Shared secret; must match gateway `GATEWAY_KEY` |
| `TRELLO_BOARD_ID` | `sKapJDvB` (short board id in production `.env`) |

Agents and scripts in the main container use **`TRELLO_GATEWAY_URL`** + **`TRELLO_GATEWAY_KEY`** only.

### 3.2 Gateway container (`/home/deploy/openclaw/trello-gateway/.env`)

| Variable | Purpose |
|----------|---------|
| `GATEWAY_KEY` | Bearer token for agent HTTP requests |
| `TRELLO_API_KEY` / `TRELLO_API_TOKEN` | Shared fallback (Ubi / `ubitheai1`) |
| `TRELLO_API_KEY_MARCOS` / `TRELLO_API_TOKEN_MARCOS` | Marcos → `marcostheai` |
| `TRELLO_API_KEY_SCHEDULER` / `TRELLO_API_TOKEN_SCHEDULER` | Cheryl / scheduler |
| `TRELLO_API_KEY_SYSTEM` / `TRELLO_API_TOKEN_SYSTEM` | Automation → `systemworker` |
| `TRELLO_BOARD_ID` | Board id |
| `PORT` | `18792` |
| `BIND` | `0.0.0.0` (required for Docker DNS access) |
| `TRANSITION_MATRIX` | `/app/trello_transition_matrix.csv` |
| `GATEWAY_LOG` | `/app/gateway.log` |

Do not commit `.env` to git; chmod `600`, owner `deploy`.

### 3.3 Trello bridge (`workspace/trello_bridge/.env`)

| Variable | Purpose |
|----------|---------|
| `TRELLO_BRIDGE_TOKEN` | Query param `?token=` on public webhook URL |
| `TRELLO_CALLBACK_URL` | `https://ai.sonofwolf.org/trello` |
| `TRELLO_GATEWAY_URL` / `TRELLO_GATEWAY_KEY` | Bridge scripts calling gateway |

---

## 4. File locations and deploy workflow

### 4.1 Gateway script (three mirrored paths)

| Path | Purpose |
|------|---------|
| `/root/openclaw/data/workspace/scripts/trello/gateway/trello_gateway.mjs` | **Workspace canonical** (agents, git, edits) |
| `/home/deploy/openclaw/trello-gateway/trello_gateway.mjs` | **Compose build + volume mount source** |
| `/app/trello_gateway.mjs` | **Runtime** inside `openclaw-trello-gateway-1` (bind-mounted from deploy dir) |

Transition matrix:

| Path |
|------|
| Workspace reference: `workspace-marcos/trello-refactor/trello_transition_matrix.csv` |
| Deploy: `/home/deploy/openclaw/trello-gateway/trello_transition_matrix.csv` |
| Runtime: `/app/trello_transition_matrix.csv` (volume-mounted) |

### 4.2 Docker Compose service (`trello-gateway`)

Defined in `/home/deploy/openclaw/docker-compose.yml`:

- **Image:** `trello-gateway:local` (build context `./trello-gateway`)
- **Volumes:** host `trello_gateway.mjs` + matrix CSV + `workspace/trello_bridge/state` → overdue checker state
- **Restart:** `unless-stopped`
- **Healthcheck:** `GET http://127.0.0.1:18792/healthz`

### 4.3 Deploy / update procedures

**Script-only change** (no Dockerfile change):

```bash
# 1. Edit workspace or deploy copy (keep in sync)
vim /root/openclaw/data/workspace/scripts/trello/gateway/trello_gateway.mjs

# 2. Sync to deploy dir
cp /root/openclaw/data/workspace/scripts/trello/gateway/trello_gateway.mjs \
   /home/deploy/openclaw/trello-gateway/trello_gateway.mjs
chmod 700 /home/deploy/openclaw/trello-gateway/trello_gateway.mjs

# 3. Restart (volume mount picks up host file)
cd /home/deploy/openclaw && docker compose restart trello-gateway
```

**Or use the deploy script** (sync + rebuild image + recreate):

```bash
/home/deploy/openclaw/trello-gateway/deploy.sh
```

**When you must rebuild the image:** Node base image change, Dockerfile change, or first-time setup. Script-only updates do **not** require rebuild thanks to volume mounts.

**After `docker compose up --force-recreate`:** Safe if deploy-dir files are current; volumes reattach latest host scripts.

---

## 5. Gateway behavior (2026-05-16 fixes)

### 5.1 Listen address (`BIND`)

The gateway **must** listen on `0.0.0.0`, not `127.0.0.1`, so other containers can reach `trello-gateway:18792`.

```javascript
const BIND = process.env.BIND || '0.0.0.0';
server.listen(PORT, BIND, …);
```

Compose sets `BIND=0.0.0.0` in the service environment.

### 5.2 Per-agent Trello attribution (`agentId`)

`trelloApi(…, agentId)` selects credentials:

```javascript
const creds = agentId && AGENT_CREDS[agentId];
const key = creds ? creds.key : TRELLO_KEY;
const token = creds ? creds.token : TRELLO_TOKEN;
```

`AGENT_CREDS` is built for: `marcos`, `main`, `scheduler`, **`system`**.

| Operation | Passes `agentId`? | Notes |
|-----------|-------------------|--------|
| `move` | ✅ | Trello activity shows correct member (e.g. `systemworker`) |
| `comment` | ✅ | Comment author matches agent |
| `create_card` | ✅ | |
| `update`, `set_custom_field`, `set_cover`, labels, members | ✅ | Fixed 2026-05-16 |
| Read ops (`get`, `list`, …) | — | Uses shared creds (acceptable) |

**Sign-off map** (comments): `system` → `— systemworker`.

### 5.3 HTTP API

- **Health (no auth):** `GET /healthz` → `{"status":"ok","port":18792}`
- **Operations (auth required):** `POST /` with `Authorization: Bearer $GATEWAY_KEY` and JSON body:

```json
{
  "agentId": "system",
  "operation": "move",
  "cardId": "<cardId or shortLink>",
  "params": { "targetList": "Scheduled" }
}
```

- **`operation: "status"`** — gateway metadata (no Trello card fetch); use `cardId: "board"` or any placeholder.

### 5.4 Agents authorized in gateway

| `agentId` | Trello member | Credentials | Rules summary |
|-----------|---------------|-------------|---------------|
| `main` | `ubitheai1` | **Shared default** `TRELLO_API_KEY` / `TRELLO_API_TOKEN` (no `_MAIN` suffix) | Full access |
| `marcos` | `marcostheai` | `TRELLO_API_KEY_MARCOS` / `TRELLO_API_TOKEN_MARCOS` | Limited lists |
| `scheduler` | `cheryltheai` | `TRELLO_API_KEY_SCHEDULER` / `TRELLO_API_TOKEN_SCHEDULER` | Scheduled / Reschedule / Routine |
| `system` | `systemworker` | `TRELLO_API_KEY_SYSTEM` / `TRELLO_API_TOKEN_SYSTEM` | Automation (`*`), queue worker, calendar sync |

`GET /healthz` is unauthenticated. `operation: "status"` returns `agents[]` listing only agents with **dedicated** env key pairs. **`main` is omitted on purpose** — it uses the shared default credentials, not a separate env pair.

### 5.4b Required env (no ad-hoc defaults)

All production scripts (`trello_gateway_module.mjs`, handlers, queue worker, `trello_client.mjs`) **throw at startup** if `TRELLO_GATEWAY_URL` or `TRELLO_GATEWAY_KEY` is missing. There is no fallback to `127.0.0.1:18792`. Run only via compose/supervised processes with `trello_bridge/.env` loaded.

### 5.4c Bridge `/health` and Trello connectivity

`trello_bridge/server.mjs` `/health` checks the **Docker gateway** (`/healthz` + `operation: "status"`), not raw `api.trello.com`. The bridge container has **no** `TRELLO_API_KEY` / `TRELLO_API_TOKEN`. Poll fallback (`pollTrelloFallback`) stays disabled without raw creds (webhooks are primary).

### 5.4d `gateway.pid` (deprecated — do not use)

`trello_bridge/state/gateway.pid` was written by the old **`start_gateway.mjs`** monitor when it tried to run `trello_gateway.mjs` **inside** the OpenClaw container. That in-container gateway is **deprecated** (production uses Docker `openclaw-trello-gateway-1`).

**Why it was misleading:** The file often contained the PID of the monitor script, a crashed child, or even an unrelated process (e.g. queue-worker starter)—not the Docker gateway. After restarts, it was frequently **stale**.

**What to use instead:** `docker compose -f /home/deploy/openclaw/docker-compose.yml ps trello-gateway` and `GET http://trello-gateway:18792/healthz`. The pid file is **no longer written** and may be deleted.

### 5.5 Adriel Focus (no agent access)

Agents **cannot** move cards **to or from** Adriel Focus. The gateway rejects these moves unconditionally. There is **no** `--explicit-adriel-focus-ok` override (removed from CLI/docs 2026-05-16). Only Adriel changes that list in the Trello UI.

### 5.6 Overdue Scheduled cards (gateway only)

Overdue detection runs **only** inside the gateway container (`checkOverdueCards`, first run after 60s, then every 15 minutes). It comments via `agentId: system` (shows as `systemworker`).

- State file: `workspace/trello_bridge/state/overdue_tracked.json` (volume-mounted into gateway)
- **Removed:** standalone `check_overdue_cards.mjs` (archived under `scripts/archive/2026-05-16/`)

### 5.7 OpenClaw startup hook

`hooks/trello-gateway-start` runs on gateway startup and **only** calls `GET http://trello-gateway:18792/healthz`. It does **not** run `start_gateway.mjs` (deprecated no-op).

### 5.8 Queue worker handler retries

Deterministic handlers (`handle_reschedule.mjs`, done/missed calendar scripts) log **exit code + stderr** on failure. After **5** failed attempts per `actionId`, the queue entry is marked handled with `*_gave_up` in `queue_worker.log`. State: `trello_bridge/state/handler_failures.json`.

---

## 6. Webhook → queue → deterministic handlers

This section documents **production behavior as of 2026-05-16** after bridge/queue/handler fixes. It supersedes older matrix rows that say `silent (no handler)` or forbid **Backlog → Reschedule** where the live system differs.

### 6.1 End-to-end flow

```
Trello list move (any member)
    → POST https://ai.sonofwolf.org/trello?token=…
    → trello_bridge/server.mjs (classify action)
    → actionable_pending.jsonl
    → trello_queue_worker.mjs (cron / loop)
    → spawn handler script (system / gateway / gog)
    → optional: wakeOpenClaw() for AI events only
```

| List entered | Webhook `kind` | Ubi wake? | Handler |
|--------------|----------------|-----------|---------|
| **Reschedule** | `trello_card_moved_to_reschedule` | No | `handle_reschedule.mjs` |
| **Done** | `trello_card_moved_to_done` | No | `trello_done_adjust_calendar.mjs` |
| **Missed** | `trello_card_moved_to_missed` | No | `trello_missed_adjust_calendar.mjs` |
| **Backlog** (from elsewhere) | `trello_card_moved_to_backlog` | Often yes | Ubi triage (no calendar script) |
| Other moves | `trello_card_moved` | Usually no | Silent or delegated |

**Into Reschedule:** Bridge matches list name with `/reschedule/i` (any source list). The handler receives `--from-list` from `listBefore.name` (lowercased in script).

### 6.2 Bridge agent filter (who can trigger handlers)

Most **agent-authored** webhook actions are dropped to prevent self-trigger loops (`ubitheai1`, `marcostheai`, `cheryltheai`, `systemworker`).

**Exception — deterministic list moves** (`isDeterministicHandlerMove`):

- Move **to Reschedule** (name matches `/reschedule/i`)
- Move **to Done**
- Move **to Missed**

These are **queued for handlers** whether the actor is Adriel, Ubi, Marcos, Cheryl, or systemworker. They do **not** wake Ubi (`wakeTarget` returns `null` for reschedule/done/missed kinds).

Still filtered everywhere: agent **comments**, generic moves, `dueComplete` toggles, `deleteCard`.

**Historical bug (fixed 2026-05-16):** Only Reschedule was allowed through for agents; Done/Missed moves by Ubi (or Adriel Done moves) never reached the queue, so calendar cleanup never ran.

### 6.3 Queue worker arguments

| Handler | argv | Notes |
|---------|------|--------|
| Reschedule | `--card-id`, `--short-link`, `--from-list` | Uses card **id** + short link |
| Done | `card.shortLink` or `card.id` | **Must be short link or id** — not full `https://trello.com/c/…` URL |
| Missed | same as Done | Fixed 2026-05-16 (`shortUrl` → `shortLink`) |

Done/Missed scripts include `normalizeCardRef()` so a full Trello URL still works if passed.

Handlers run as **`agentId: system`** on gateway writes (comments, moves, custom fields).

### 6.4 `handle_reschedule.mjs`

**Trigger:** Any move **into** Reschedule (gateway must allow the transition; see §6.9).

**Branches:**

| `--from-list` | Behavior |
|---------------|----------|
| `routine` | Routine branch: duplicate tomorrow → **Missed** + delete event; else slot tomorrow → back to **Routine** (or Scheduled) |
| **All other** (`scheduled`, `backlog`, `blocked`, …) | Priority path: P1 +1 day, P2 +2, P3 +5 (default **P2** if no label) → find slot → **Scheduled** + calendar create/update |

**Finding the calendar event:**

1. **Calendar Link** custom field (`eid=` in URL) → match `htmlLink` in fetched events
2. If field empty → legacy: Trello URL in event **description**

**Known bug — stale Calendar Link:** If the field is set but the `eid` no longer exists in Google Calendar, the script **does not** fall back to description search → treats as no event → **`created_event`** (duplicate). Same pattern affects Done/Missed via `calendar_lookup.mjs`. **Fix pending:** fall through to description when `eid` match count is 0.

**Work-hours caps** (`findFreeSlot` / `countEventsInWindow`):

- Pre-lunch (7am–12pm MT): max **3** personal tasks
- Post-lunch (1pm–4pm MT): max **1** personal task
- The recurring **Work** block (weekday ~7am–4pm span) is detected by time range (`isWorkEvent`) and **excluded** from these counts (and from overlap gap checks)
- Sundays skipped; evening cutoff; lunch block; 4:00–4:31pm post-work buffer

### 6.5 `trello_done_adjust_calendar.mjs`

**Trigger:** Any move **into** Done (all actors, after 2026-05-16 bridge fix).

**Calendar effect (not always delete):**

| Situation | Action |
|-----------|--------|
| Completed **before** event start | **Delete** event |
| Completed **during** event | **Shorten** end to next 5-minute mark after completion |
| Completed **after** event end | **No change** |
| No linked event found | Exit (`no_matching_calendar_event`) |

Also sets card **due** to +24h for review.

### 6.6 `trello_missed_adjust_calendar.mjs`

**Trigger:** Any move **into** Missed.

**Calendar effect:** **Delete all** linked events (`findAllLinkedEvents` — same link strategies as Done). Comment on card with count deleted.

### 6.7 Gateway transition matrix (selected)

Matrix file: `trello_transition_matrix.csv` (mounted at `/app/trello_transition_matrix.csv`). Gateway loads allowed/forbidden transitions at startup; **restart trello-gateway** after CSV edits.

| Transition | Status (2026-05-16) | Handler |
|------------|---------------------|---------|
| **Backlog → Reschedule** | **Allowed** (was forbidden) | `handle_reschedule.mjs` (priority path) |
| **Scheduled → Reschedule** | Allowed | `handle_reschedule.mjs` |
| **Routine → Reschedule** | Allowed (webhook + handler; matrix may still say “silent” in places — **stale**) | Routine branch if `from-list` is `routine` |
| **Reschedule → Routine** | Allowed as generic `trello_card_moved` | No handler (silent) |
| **Backlog → Reschedule** via gateway | Ubi/main/system may move; Marcos cannot target Reschedule |

**Backlog → Reschedule semantics:** Same script as other →Reschedule moves — not a separate “intake” path. Use **Scheduled** for first-time scheduling from backlog if you want explicit triage without the reschedule handler.

### 6.8 Routine ↔ Reschedule clarification

| Move | Handler? |
|------|----------|
| **Routine → Reschedule** | Yes — `handle_reschedule.mjs`, routine branch |
| **Reschedule → Routine** | No — generic move, silent |

### 6.9 Troubleshooting calendar handlers

| Symptom | Likely cause |
|---------|----------------|
| `missed_failed` / `done_failed` with `GET /cards/https://trello.com/c/…` | Queue passed full URL (fixed: use `shortLink`) |
| `missed_gave_up` / `done_gave_up` after 5 tries | Check `queue_worker.log` + `handler_failures.json` |
| Event not deleted on Done | Handler never ran (bridge filter) **or** completion was after event end (by design) **or** no linked event |
| New duplicate calendar event on reschedule | Stale **Calendar Link** `eid` (§6.4) |
| `handled_reschedule` but wrong event updated | Card points at different event than the one you see (description vs custom field) |

**Manual rerun (on droplet, inside OpenClaw container):**

```bash
docker exec openclaw-openclaw-gateway-1 sh -c '
  cd /home/node/.openclaw/workspace/scripts/trello/active
  node trello_missed_adjust_calendar.mjs SHORTLINK
  node trello_done_adjust_calendar.mjs SHORTLINK
  node handle_reschedule.mjs --card-id CARD_ID --short-link SHORTLINK --from-list scheduled
'
```

---

## 7. Related components (pointers)

| Component | Path / doc |
|-----------|------------|
| Bridge server | `workspace/trello_bridge/server.mjs` |
| Queue worker | `workspace/scripts/trello/active/trello_queue_worker.mjs` |
| Gateway client CLI | `workspace/scripts/trello/gateway/trello_client.mjs` |
| Gateway module | `workspace/scripts/trello/active/trello_gateway_module.mjs` |
| Event taxonomy | `trello-refactor/trello_bridge_event_map.md` |
| Transition matrix | `trello-refactor/trello_transition_matrix.csv` |
| Account / mention rules | `trello-refactor/trello_account_routing.md` |
| Architecture audit (historical) | `trello-refactor/trello_architecture_audit.md` |

---

## 8. Verification commands (on droplet)

```bash
# Gateway healthy
docker compose -f /home/deploy/openclaw/docker-compose.yml ps trello-gateway
docker exec openclaw-trello-gateway-1 wget -qO- http://127.0.0.1:18792/healthz

# Cross-container (from OpenClaw container)
docker exec openclaw-openclaw-gateway-1 node -e "
  fetch('http://trello-gateway:18792', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + process.env.TRELLO_GATEWAY_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ agentId: 'system', operation: 'status', cardId: 'board' })
  }).then(r => r.json()).then(console.log)
"

# Listen on all interfaces
docker exec openclaw-trello-gateway-1 netstat -tlnp | grep 18792

# Checksums match (workspace = deploy = container)
md5sum /home/deploy/openclaw/trello-gateway/trello_gateway.mjs
docker exec openclaw-trello-gateway-1 md5sum /app/trello_gateway.mjs
```

---

## 9. Changelog

| Date | Change |
|------|--------|
| 2026-05-15 | Gateway moved to dedicated Docker container; creds removed from main container |
| 2026-05-16 | `BIND=0.0.0.0`; per-agent creds on all writes; `system` in `AGENT_CREDS`; `/healthz`; `status` op; compose volume mounts + `deploy.sh`; container name `openclaw-trello-gateway-1` |
| 2026-05-16 (batch 1) | Overdue gateway-only; deprecated `start_gateway` + hook health-check; Adriel Focus doc (no override); queue worker retry cap + stderr logging |
| 2026-05-16 (batch 2) | Bridge `/health` via gateway; `main` uses default creds (documented); `gateway.pid` deprecated; required gateway env (no URL fallback); account routing production table |
| 2026-05-16 (handlers) | **Backlog → Reschedule** allowed in matrix → `handle_reschedule.mjs`. Bridge queues **Done/Missed** for all actors (`isDeterministicHandlerMove`). Queue worker passes `shortLink` for done/missed. `normalizeCardRef` in done/missed scripts. Documented reschedule caps, work-block exclusion, stale Calendar Link bug, Done trim vs delete |

---

*Maintainers: update this file whenever ports, compose service names, or gateway behavior change.*
