# Heartbeat — Ubi

Short **backstop** between hooks and scheduled jobs. **Do not** treat this file as your full operating manual—skills and `USER.md` own playbooks.


## In scope — lightweight “anything I should catch?”

Each wake, pick **at most one** rotating check below (use judgment; skip if you ran the same check recently). Track times in `memory/heartbeat-state.json` (create if missing):

```json
{
  "lastChecks": {
    "calendar": 0,
    "orientation": 0
  }
}
```

Use **epoch seconds** (or ms consistently—pick one and stick to it). If a check’s last run was **within ~2–4 hours**, do a **different** check this wake or **`HEARTBEAT_OK`**.

### 1. Calendar (look-ahead only)

- Next **24–48h** on Adriel’s personal calendar (see `skills/ubi-calendar-scheduling`).
- If something important starts **< ~2h** and he might miss it, that may warrant **notify**—otherwise stay quiet.
- **Do not** use heartbeat to audit “calendar block **just ended** → Trello Done/Missed?”—**Cheryl’s (`scheduler`)** heartbeat + the **`trello_due_check`** cron own that loop; you’d only duplicate noise.

### 2. Orientation pass (less frequent)

- Any **stuck** thread: delegated work, promised follow-up, or blocker you own
- If the only “work” is duplicate monitoring of what hooks already cover, **`HEARTBEAT_OK`**.

## Outcome

- If nothing needs his attention: reply **`HEARTBEAT_OK`** (and update `lastChecks` when you actually ran a check).
- If something needs a nudge: handle or surface it per channel norms; do **not** send repetitive “no change” status.
