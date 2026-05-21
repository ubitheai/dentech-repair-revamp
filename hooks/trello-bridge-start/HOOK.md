---
name: trello-bridge-start
description: "Start the Trello webhook bridge on gateway startup"
---

Starts `trello_bridge/server.mjs` via the guarded starter script (`start_bridge.mjs`) so Trello webhook events can be converted into OpenClaw hook wakes.

The bridge handles two pipelines:
1. **Webhook ingestion** — Trello sends activity to `https://ai.sonofwolf.org/trello`, bridge classifies it
2. **Poll fallback** — Bridge polls Trello every ~30s to catch webhook misses

The bridge writes actionable events to `actionable_pending.jsonl` which the queue worker consumes. It also wakes agents via the OpenClaw hooks API for events that need judgment (comments, mentions, backlog arrivals).

**Startup file:** `trello_bridge/start_bridge.mjs`
**Bridge script:** `trello_bridge/server.mjs`
**Bridge port:** 18990 (internal, container to container)
**Env file:** `trello_bridge/.env` (loads `TRELLO_BRIDGE_TOKEN`, `GATEWAY_KEY`)
**Webhook URL:** `https://ai.sonofwolf.org/trello?token=...` → routed to bridge on port 18990
