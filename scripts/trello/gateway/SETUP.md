# Trello Gateway Setup

**Production:** See `workspace-marcos/trello-refactor/trello_production_architecture.md` for droplet ports, Docker DNS, and deploy workflow. This file covers the gateway component only.

## What This Does

Hides Trello API credentials from agents. Agents call the gateway; gateway validates and executes.

## Files

- `trello_gateway.mjs` — Gateway daemon (runs in **trello-gateway** Docker container)
- `trello_client.mjs` — Thin wrapper agents use
- `SETUP.md` — This file

## Production deployment (Docker — current)

The gateway runs as compose service **`trello-gateway`** on the droplet (`/home/deploy/openclaw`).

| Item | Value |
|------|--------|
| Container name | `openclaw-trello-gateway-1` |
| Docker DNS | `http://trello-gateway:18792` |
| Host access (SSH) | `http://127.0.0.1:18792` |
| Runtime script | `/app/trello_gateway.mjs` (volume-mounted from `/home/deploy/openclaw/trello-gateway/`) |
| Credentials | `/home/deploy/openclaw/trello-gateway/.env` (not in main container) |
| Healthcheck | `GET /healthz` (no auth) |
| Deploy script | `/home/deploy/openclaw/trello-gateway/deploy.sh` |

### Update gateway code

```bash
# Edit workspace copy, sync to deploy dir, restart
cp /root/openclaw/data/workspace/scripts/trello/gateway/trello_gateway.mjs \
   /home/deploy/openclaw/trello-gateway/trello_gateway.mjs
chmod 700 /home/deploy/openclaw/trello-gateway/trello_gateway.mjs
cd /home/deploy/openclaw && docker compose restart trello-gateway
```

Or: `/home/deploy/openclaw/trello-gateway/deploy.sh` (sync + rebuild + up).

### Docker Compose environment (gateway container)

Inject via `/home/deploy/openclaw/trello-gateway/.env` and compose `environment:`:

```yaml
environment:
  BIND: "0.0.0.0"   # required — other containers use Docker DNS
  PORT: 18792
```

Required in `.env`:

```
TRELLO_API_KEY=…
TRELLO_API_TOKEN=…
TRELLO_API_KEY_MARCOS=…
TRELLO_API_TOKEN_MARCOS=…
TRELLO_API_KEY_SCHEDULER=…
TRELLO_API_TOKEN_SCHEDULER=…
TRELLO_API_KEY_SYSTEM=…
TRELLO_API_TOKEN_SYSTEM=…
TRELLO_BOARD_ID=sKapJDvB
GATEWAY_KEY=…
TRANSITION_MATRIX=/app/trello_transition_matrix.csv
GATEWAY_LOG=/app/gateway.log
```

### Main container / agent environment

```json
{
  "env": {
    "TRELLO_GATEWAY_URL": "http://trello-gateway:18792",
    "TRELLO_GATEWAY_KEY": "<same as GATEWAY_KEY in gateway .env>",
    "OPENCLAW_AGENT_ID": "marcos"
  }
}
```

**Important:** Agents get `TRELLO_GATEWAY_KEY` but NOT `TRELLO_API_KEY` / `TRELLO_API_TOKEN`.

### Agent CLI

```bash
node /home/node/.openclaw/workspace/scripts/trello/gateway/trello_client.mjs move <cardId> <targetList>
```

## Legacy: root on host (not used in production)

Older docs referenced `/usr/local/bin/trello_gateway.mjs` and `/etc/trello-gateway/env`. The droplet uses the Docker layout above instead.

## Security Model

| Who | Can See | Cannot See |
|-----|---------|------------|
| Gateway container | All Trello credentials, transition matrix | — |
| Main container / agents | `TRELLO_GATEWAY_URL`, `TRELLO_GATEWAY_KEY` | Trello API tokens, gateway source on host (mounted read-only in gateway only) |

## Validation Rules

The gateway enforces:

1. **Transition matrix** — Only allowed moves per the CSV
2. **Agent authorization** — Per-agent list rules
3. **Adriel Focus protection** — All agent moves to or from Adriel Focus are permanently blocked (no override flag)
4. **Archive blocking** — Agents cannot archive cards
5. **Per-agent Trello identity** — Writes pass `agentId` so Trello activity shows the correct member (`systemworker`, `marcostheai`, etc.)

## Log Format

```json
{"ts":"2026-05-13T23:00:00Z","event":"success","agentId":"system","operation":"move","cardId":"xxx","result":{"moved":true,"from":"Reschedule","to":"Scheduled"}}
```

Container logs: `docker logs openclaw-trello-gateway-1`  
File log (if configured): `/app/gateway.log` inside gateway container.

## Troubleshooting

| Symptom | Check |
|---------|--------|
| `ECONNREFUSED` from main container | Gateway must listen on `0.0.0.0`; use `http://trello-gateway:18792`, not host `127.0.0.1` |
| Agents get 401 | `TRELLO_GATEWAY_KEY` must match `GATEWAY_KEY` in gateway `.env` |
| Agents get 403 | Transition forbidden or agent lacks authorization |
| Moves show as `ubitheai1` instead of `systemworker` | Ensure gateway build passes `agentId` to `trelloApi` on `move` / writes |
| Container unhealthy | `curl http://127.0.0.1:18792/healthz` inside gateway container |
| Wrong code after recreate | Confirm volume mount and `/home/deploy/openclaw/trello-gateway/trello_gateway.mjs` is current |

## Overdue card detection

Runs **only** inside the gateway container (`checkOverdueCards`, every 15 minutes). Do not run archived `check_overdue_cards.mjs`.
