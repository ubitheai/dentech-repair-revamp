# Workspace rewrite audit — 2026-05-11

## Scope checked

- Main workspace: `AGENTS.md`, `SOUL.md`, `USER.md`, `IDENTITY.md`, `MEMORY.md`, and `skills/*/SKILL.md`.
- Cheryl workspace: `AGENTS.md`, `SOUL.md`, `USER.md`, `IDENTITY.md`, `MEMORY.md`, `DREAMS.md`, and `skills/*/SKILL.md`.
- Marcos workspace: `AGENTS.md`, `SOUL.md`, `USER.md`, `IDENTITY.md`, `MEMORY.md`, `DREAMS.md`, and `skills/*/SKILL.md`.
- Tried direct inter-agent checks via `sessions_send` to `agent:scheduler:main` and `agent:marcos:main`.

## Good / preserved

- Main Ubi role is clear: Ubi is `main`, coordinates, verifies, synthesizes, updates Trello.
- Trello source-of-truth rules survived in `skills/ubi-trello-ops/SKILL.md`.
- Adriel Focus lock survived and is explicit.
- Calendar 1:1 and calendar-as-schedule-only rules survived.
- Cheryl split is mostly clean: Cheryl owns Google Calendar mechanics and does not write Trello.
- Marcos split is mostly clean: Marcos owns repo/devops/evidence, no direct Trello hygiene, no deploy/merge/credential/security changes without approval.
- Marcos Lora boundary is strong: Marcos must not message Lora or surface Adriel private/work context to her.

## Issues found

### 1. Ubi Lora skill is too permissive and has a syntax typo

File: `/home/node/.openclaw/workspace/skills/ubi-lora-boundary/SKILL.md`

Problems:
- E.164 line is malformed: `` `+1-727-2760294 `` missing closing backtick and not normalized.
- Still says Adriel approved sharing full calendar event details with Lora unless narrowed.
- Does not yet encode the latest stricter rule: do not use WhatsApp with Lora as an ongoing coordination channel; no “passed that to Adriel” acknowledgements unless Adriel explicitly approves that exact message.

Recommended replacement for Rules section:

```md
- Lora is an approved **inbound** WhatsApp sender for narrow calendar visibility and task intake.
- Do **not** use WhatsApp with Lora as an ongoing coordination channel. Do **not** proactively message Lora, continue coordination, or send “passed that to Adriel” style updates unless Adriel explicitly asked for that exact message.
- Do **not** share Adriel's private context, work/task status, routine details, or calendar churn with Lora unless Adriel explicitly approved that exact disclosure.
- If Lora messages directly, answer only a simple factual question when needed and stay inside the narrow approved scope. For anything involving Adriel’s plans, calendar changes, tasks, location, status, or choices, route it to Adriel on Telegram/Trello and wait for his approval before acting or replying further.
- If Lora asks Adriel to complete something, create or track it as a normal Trello item for Adriel/Ubi; do not coordinate the outcome back to Lora unless Adriel approves.
- If Lora-requested scheduling conflicts, gather the full picture, propose what to move to Adriel, and ask Adriel for final approval before making calendar or Trello schedule changes or involving Lora further.
- When in doubt, ask Adriel on Telegram before contacting or updating Lora.
```

Also normalize the sender line to:

```md
- **Lora (expected E.164):** `+17272760294`
```

### 2. Cheryl Lora skill is also still too permissive

File: `/home/node/.openclaw/workspace-scheduler/skills/cheryl-lora-boundary/SKILL.md`

Problems:
- Says full calendar event detail sharing is approved unless narrowed.
- Does not explicitly ban continuing WhatsApp coordination or reporting outcomes back to Lora.

Recommended patch:
- Change “calendar visibility” to “narrow calendar visibility”.
- Add: Cheryl must not continue WhatsApp coordination, send “passed that to Adriel” acknowledgements, or report outcomes back to Lora unless Adriel explicitly approved that exact message.
- For anything involving Adriel’s plans/calendar changes/tasks/location/status/choices, Cheryl routes to Adriel/Ubi first and waits.

### 3. Cheryl identity has markdown formatting typos

File: `/home/node/.openclaw/workspace-scheduler/IDENTITY.md`

Cosmetic but worth fixing:
- `agent id `**scheduler`**` should be `agent id **`scheduler`**`.
- `` `**skills/...`** `` links should be **`skills/...`**.

### 4. Removed: custom command-memory skill references

Adriel confirmed on 2026-05-11 that the former custom command-memory skill is intentionally gone and should not return. Treat old Trello/system mentions as stale history, not an action item. Do not recreate the file and do not preserve it as a dependency.

### 5. Inter-agent messaging is not currently healthy from this session

Tried:
- `sessions_send` to `agent:scheduler:main`
- `sessions_send` to `agent:marcos:main`

Both failed with:

```text
gateway closed (1000 normal closure): no close reason
Gateway target: ws://127.0.0.1:18789
```

So the instruction saying agents can message/wake `main` is aspirational right now unless another session/runtime path works. Needs gateway/tool allowlist or runtime health check before relying on it.

### 6. Files are root-owned, so Ubi could not patch directly from this Telegram session

Examples:

```text
-rw-r--r-- 1 root root /home/node/.openclaw/workspace/skills/ubi-lora-boundary/SKILL.md
-rw-r--r-- 1 root root /home/node/.openclaw/workspace-scheduler/skills/cheryl-lora-boundary/SKILL.md
-rw-r--r-- 1 root root /home/node/.openclaw/workspace-scheduler/IDENTITY.md
```

`edit` failed with `EACCES`; elevated exec is unavailable for Telegram direct sessions.

## Recommendation

Do not trust the rewrite as fully clean yet. The core split is good, but the Lora boundary regression is serious because it already caused real friction. Fix the root-owned files from a writable/admin path, then run a fresh-session reload test plus one deliberate `scheduler → main` and `marcos → main` message smoke test.

## Follow-up: sessions_send/A2A diagnosis — 2026-05-11 18:56 UTC

Adriel asked for deeper research because these agents are in the same OpenClaw instance.

### What is *not* broken

Config says cross-agent messaging should be allowed:

```json
"tools": {
  "sessions": { "visibility": "all" },
  "agentToAgent": { "enabled": true, "allow": ["main", "scheduler", "marcos"] }
}
```

Local docs confirm `sessions_send` should work across visible sessions when `tools.sessions.visibility="all"` and cross-agent targeting is allowed by `tools.agentToAgent`.

The target agents did receive and answer messages despite the tool returning an error:

- Cheryl `agent:scheduler:main` received the smoke test and replied: `Received — Cheryl = scheduler for calendar mechanics; Ubi/main owns Trello coordination.`
- Marcos `agent:marcos:main` received the smoke test and replied: `Received — Marcos = marcos, repo/devops/evidence; Ubi/main owns Trello coordination and Adriel-facing follow-up.`

Fire-and-forget also works:

```json
sessions_send(..., timeoutSeconds: 0)
=> { "status": "accepted", "delivery": { "status": "pending", "mode": "announce" } }
```

The messages then appear in `sessions_list` / `sessions_history`.

### What appears broken

The **synchronous wait/inline-return path** of `sessions_send` is broken or misleading from this Telegram direct session.

Evidence:

- `sessions_send(..., timeoutSeconds: 120)` returned:

```text
gateway closed (1000 normal closure): no close reason
Gateway target: ws://127.0.0.1:18789
Source: local loopback
Config: /home/node/.openclaw/openclaw.json
Bind: loopback
```

- A smaller wait-path test to Cheryl returned:

```text
status: timeout
error: gateway timeout after 12000ms
```

…but Cheryl’s session history shows she replied `WAIT_PATH_OK` immediately.

### Current hypothesis

The actual A2A injection/run is fine. The broken part is likely the **reply-back / announce / delivery completion wait** that `sessions_send` tries to perform after the target has already answered.

Clue: Cheryl and Marcos main sessions have `deliveryContext.channel: "webchat"`, while this requester is Telegram. Docs say peer `sessions_send` uses an A2A follow-up path and then asks the target to produce an announce message and deliver it to the visible channel/thread. The tool result may be waiting on that announce/delivery path, not the target model reply itself.

So `timeoutSeconds: 0` is a reliable workaround for now: enqueue with fire-and-forget, then use `sessions_history` or `sessions_list` to read the target reply.

### Practical recommendation

For Ubi → Cheryl/Marcos until this is fixed:

1. Use `sessions_send` with `timeoutSeconds: 0`.
2. Wait briefly or rely on normal session update.
3. Read back with `sessions_history(sessionKey=...)`.

Do not treat `gateway closed (1000)` or the 12s timeout as proof that the target did not receive the message.


## Follow-up: Lora boundary files patched — 2026-05-11 20:06 UTC

Patched after permissions were fixed:

- `/home/node/.openclaw/workspace/skills/ubi-lora-boundary/SKILL.md`
  - normalized Lora E.164 to `+17272760294`;
  - changed approved role to narrow inbound visibility/task intake;
  - added explicit ban on ongoing WhatsApp coordination, “passed that to Adriel” acknowledgements, and broad private/calendar/task sharing unless Adriel approves that exact message/disclosure;
  - directs plan/calendar/task/status/choice items to Adriel on Telegram/Trello first.
- `/home/node/.openclaw/workspace-scheduler/skills/cheryl-lora-boundary/SKILL.md`
  - changed full-calendar-detail language to narrow visibility;
  - added ban on continued WhatsApp coordination/reporting outcomes to Lora;
  - tells Cheryl to route plan/calendar/task/location/status/choice items to Adriel/Ubi before acting or replying further.
- `/home/node/.openclaw/workspace-scheduler/IDENTITY.md`
  - fixed markdown formatting around `scheduler` and skill links.

Verified by reading all three files after edit.

## Follow-up: command-memory removed and A2A retested — 2026-05-11 20:20 UTC

- Adriel confirmed the former custom command-memory skill is gone permanently. Living workspace references now treat old mentions as stale history only; do not recreate it.
- Fresh-session forward A2A sanity checks passed after gateway restart:
  - Ubi → Cheryl: `FRESH_FORWARD_OK_CHERYL`, `delivery.status: skipped`.
  - Ubi → Marcos: `FRESH_FORWARD_OK_MARCOS`, `delivery.status: skipped`.
- Reverse A2A remains broken/separate:
  - Cheryl/Marcos attempts to send to `agent:main:main` timed out at the gateway wait layer.
  - `label: main` did not resolve.
  - Even `timeoutSeconds: 0` from Cheryl/Marcos to `agent:main:main` returned gateway timeout in their tool results.
- Documentation PR opened in UbiClawBot: https://github.com/adriellpz/UbiClawBot/pull/13
