---
name: trello-queue-worker-start
description: "Start the Trello queue worker on gateway startup"
---

Starts `trello_queue_worker.mjs` via the guarded starter script (`start_queue_worker.mjs`) so Trello reschedule/missed/done events are processed automatically.

The queue worker dequeues events from `actionable_pending.jsonl` (written by the bridge) and:
- Spawns `handle_reschedule.mjs` for cards moved to Reschedule (deterministic date math + conflict detection)
- Spawns `trello_done_adjust_calendar.mjs` for cards moved to Done (calendar event trim)
- Spawns `trello_missed_adjust_calendar.mjs` for cards moved to Missed (calendar event deletion)
- Logs and marks all other events as handled (bridge handles agent wakes)

The queue worker uses the Trello Gateway (separate `trello-gateway` container) for all Trello operations. It has no direct Trello API credentials.

**Startup file:** `trello_bridge/start_queue_worker.mjs`
**Worker script:** `scripts/trello/active/trello_queue_worker.mjs`
**Gateway URL:** `http://trello-gateway:18792` (via `TRELLO_GATEWAY_URL` env var)
**Poll interval:** 30 seconds
**Crash recovery:** `start_queue_worker.mjs` monitors the worker and respawns on any exit (up to 50 restarts, 2s delay between). This catches crashes, OOM kills, and accidental terminations.
