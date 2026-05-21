---
name: trello-gateway-start
description: "Verify Docker trello-gateway is reachable on OpenClaw startup"
---

On OpenClaw startup this hook **only health-checks** the production gateway — it does **not** start `trello_gateway.mjs` inside this container.

**Gateway service:** Docker compose service `trello-gateway` (`openclaw-trello-gateway-1`)  
**URL:** `TRELLO_GATEWAY_URL` or `http://trello-gateway:18792`  
**Health:** `GET /healthz`

**Log:** `trello_bridge/state/gateway-hook.log`

**Deprecated:** `trello_bridge/start_gateway.mjs` — do not use; gateway runs in its own container with volume-mounted `/app/trello_gateway.mjs`.

See: `workspace-marcos/trello-refactor/trello_production_architecture.md`
