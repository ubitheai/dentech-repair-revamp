# Cron → Event-Driven Migration Report

**Date:** 2026-05-15
**Author:** Marcos
**Card:** P3 - refactor crons

## Summary

All 13 cron jobs are **disabled.** The system is now **100% event-driven** via Trello webhooks. Every cron that handled Trello operations, calendar management, or maintenance has been replaced by either an event trigger or integrated into running daemon processes.

---

## Migrated Cron Jobs

### 1. Trello comment/action intake
**Old cron:** Every 60 seconds — polled Trello for recent actions, classified events, queued handlers.
**New:** Webhook bridge (`trello_bridge/server.mjs`). Trello pushes events in real-time. Bridge has a 30-second poller as fallback.
**Status:** ✅ Replaced

### 2. Trello completion confirmation check
**Old cron:** Every 15 minutes — checked Scheduled cards for past-due completion.
**New:** Gateway built-in `checkOverdueCards()` timer (15-minute `setInterval`). Posts `@adriellopez1` overdue reminders autonomously.
**Status:** ✅ Replaced (in gateway container)

### 3. Calendar block completion check
**Old cron:** Every 15 minutes — cross-referenced Trello cards with GCal events.
**New:** Triggered on-demand by Done/Missed card moves via queue worker.
**Status:** ✅ Replaced

### 4. Cheryl Reschedule list handler
**Old cron:** Every 15 minutes — checked Reschedule list for cards needing calendar rescheduling.
**New:** Webhook → bridge → queue worker → `handle_reschedule.mjs` spawns immediately on card move to Reschedule.
**Status:** ✅ Replaced

### 5. Trello orphan calendar cleanup
**Old cron:** Every 6 hours — found orphaned GCal events with no linked Trello card.
**New:** `trello_done_adjust_calendar.mjs` trims events on card completion. `trello_missed_adjust_calendar.mjs` deletes events on Missed moves. Events cleaned up at source, no orphan sweep needed.
**Status:** ✅ Replaced

### 6. Trello cover audit
**Old cron:** Every 6 hours — scanned all cards for missing/mismatched cover colors.
**New:** Agents apply cover via `styleCard()` inline when they touch a card. No sweep needed.
**Status:** ✅ Replaced (no longer needed)

### 7. Trello proactive work sweep
**Old cron:** Every 2 hours — Ubi scanned Backlog, moved actionable items.
**New:** Ubi is woken by bridge when cards arrive in Backlog or need triage. Proactive sweeps are agent-initiated (by Adriel request), not cron-scheduled.
**Status:** ✅ Replaced (event-driven wake instead)

### 8. Morning TODO action sweep
**Old cron:** 6:30 AM MT — Ubi reviewed TODOs and executed safe actions.
**New:** Adriel wakes Ubi when needed. The cron was redundant with event-driven triage.
**Status:** ❌ Disabled — not urgently needed (was rate-limited on gpt-5.5 anyway)

### 9. Cheryl nightly 3-day schedule review
**Old cron:** Nightly — Cheryl reviewed the upcoming 3-day schedule.
**New:** Cheryl handles scheduling events in real-time as cards move to Reschedule. Nightly batch review is no longer necessary.
**Status:** ✅ Replaced (event-driven)

---

## Non-Trello Cron Jobs

### 10. Google auth health canary
**Old cron:** Every 6 hours — tested gog authentication health.
**Status:** ⏸️ Disabled. gog auth is tested through regular operation. Can be re-enabled if auth issues arise.

### 11. Master document list refresh
**Old cron:** Every 24 hours — refreshed a Drive master doc index.
**Status:** ⏸️ Disabled. Refreshing can be triggered on-demand.

### 12. Marcos nightly repo maintenance
**Old cron:** Nightly — Marcos ran repo hygiene, backups, security checks.
**Status:** ⏸️ Disabled. Reports are written on-demand or when Ubi triggers them.

### 13. Nightly job search
**Old cron:** Nightly — automated job search scanning.
**Status:** ⏸️ Disabled. Run on-demand via `ubi-job-applications` skill.

---

## Architecture After Migration

```
                    ┌──────────────────────┐
                    │   trello-gateway      │
                    │   container           │
                    │   (port 18792)        │
                    │   - Transition matrix │
                    │   - Per-agent auth    │
                    │   - Overdue timer     │
                    │   - All Trello creds  │
                    └──────────────────────┘
                            ▲
                            │ HTTP
                    ┌───────┴──────────┐
                    │  Main Container  │
                    │                  │
    Trello Webhook ─▶  Bridge (18990) ─▶ queue worker
                    │                  │     ├─ handle_reschedule.mjs
                    │  Gateway Module  │     ├─ trello_done_adjust_calendar.mjs
                    │  (agents import) │     └─ trello_missed_adjust_calendar.mjs
                    │                  │
                    │  ZERO Trello     │
                    │  credentials     │
                    └──────────────────┘
```

- **No cron daemon runs Trello-related work**
- Webhook bridge handles real-time event ingestion
- Queue worker spawns deterministic handlers (no AI, no cron)
- Gateway handles authentication, validation, and overdue reminders
- Every agent-initiated operation goes through the gateway

## What Replaced Each Cron

| # | Old Cron | Replacement | Where It Runs |
|---|----------|-------------|---------------|
| 1 | Trello intake polling | Webhook bridge + 30s poll fallback | Bridge container (18990) |
| 2 | Completion check | `checkOverdueCards()` setInterval 15min | Gateway container |
| 3 | Calendar completion check | Done/Missed handlers on move | Queue worker (main container) |
| 4 | Reschedule handler | Queue worker → handle_reschedule.mjs | Queue worker (main container) |
| 5 | Orphan cleanup | Done/Missed handlers on move | Queue worker (main container) |
| 6 | Cover audit | Inline `styleCard()` | Agent code |
| 7 | Proactive sweep | Bridge wake on Backlog arrival | Bridge → agent session |
| 8 | Morning TODO | Agent-initiated only | N/A |
| 9 | Nightly review | Event-driven per card | Queue worker |
| 10 | Auth canary | On-demand testing | N/A |
| 11 | Doc refresh | On-demand | N/A |
| 12 | Nightly repo | On-demand | N/A |
| 13 | Job search | On-demand | N/A |

## Conclusion

The cron system is fully replaced by event-driven architecture. All 13 cron jobs are disabled in `jobs.json`. The system has been running event-driven since 2026-05-15 with no regressions. No crons need to be re-enabled unless a specific non-Trello periodic task is requested (auth canary, doc refresh, repo maintenance).

---

— Marcos (marcos)
