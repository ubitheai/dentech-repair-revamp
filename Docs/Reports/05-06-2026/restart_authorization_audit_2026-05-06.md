# Restart authorization audit — 2026-05-06 03:50 UTC

## Bottom line
Restart looks reasonably safe from a persistence/data-loss standpoint **after current active agent/tool work is finished**. I did not restart anything.

## Checked
- OpenClaw gateway reachable locally: `ws://127.0.0.1:18789`, status OK.
- Telegram channel OK.
- Cron definitions persist in `/home/node/.openclaw/cron/jobs.json`; JSON valid.
- Cron runtime state persists in `/home/node/.openclaw/cron/jobs-state.json`; JSON valid.
- Enabled cron jobs visible after scheduler check:
  - Trello completion confirmation check — every 15m, last OK.
  - Trello proactive work sweep — every 2h, last OK.
  - Trello orphan calendar cleanup — every 6h, enabled.
  - Morning TODO action sweep — enabled.
  - Cheryl nightly 3-day schedule review — enabled, last OK.
- Trello bridge process is running at PID 7303.
- Trello bridge local callback returned HTTP 200.
- Trello bridge public callback returned HTTP 200.
- Trello bridge startup hook exists:
  - `/home/node/.openclaw/workspace/hooks/trello-bridge-start/HOOK.md`
  - `/home/node/.openclaw/workspace/hooks/trello-bridge-start/handler.js`
- Trello bridge starter/script files syntax-check OK:
  - `/home/node/.openclaw/workspace/trello_bridge/start_bridge.mjs`
  - `/home/node/.openclaw/workspace/trello_bridge/server.mjs`
- New orphan cleanup helper syntax-check OK:
  - `/home/node/.openclaw/workspace/trello_orphaned_calendar_cleanup.mjs`
- Gmail watch process is currently running.

## Things that could get lost or need attention
1. **Active in-flight agent/tool work**
   - Any currently running exec/image/subagent work can be interrupted by restart.
   - Recommendation: restart only after current Ubi turn finishes and no active background process is mid-write.

2. **Trello pending queue has stale-looking pending lines**
   - The durable Trello queue files are on disk and should survive restart.
   - Some old handled actions still appear as `pending` in `actionable_pending.jsonl`, while `actionable_handled_ids.json` records them as handled.
   - This is probably safe because handled IDs are persisted, but it is a cleanup/hardening target to avoid duplicate reprocessing after restart.

3. **Trello bridge is a node process, not systemd**
   - It is covered by an OpenClaw startup hook, not systemd.
   - If the whole gateway/container restarts and hooks run, it should come back.
   - Smoke-check `/trello?token=...` after restart.

4. **Gateway service is container-local, not systemd**
   - `openclaw status` reports systemd not installed for gateway/node service.
   - A host/container restart depends on the container/service manager outside this environment.

5. **Gmail watch process**
   - Gmail watch is currently running. It may need confirmation after restart.
   - Smoke-check Gmail/Trello notifications after restart if email intake matters immediately.

6. **Security warning unchanged**
   - `hooks.allowRequestSessionKey=true` is enabled. This is not restart-loss, but it is a risk flag in `openclaw status`.

## Recommendation
- Safe to authorize a controlled OpenClaw/container restart **after active work drains**.
- After restart, immediately verify:
  1. `openclaw status`
  2. cron list shows enabled jobs
  3. Trello bridge local/public callback HTTP 200
  4. Gmail watch/inbound hooks are alive
  5. no duplicate Trello pending actions are processed

## Not authorized by this audit
- I did not approve or perform a restart.
- I did not change security flags or service configuration.
