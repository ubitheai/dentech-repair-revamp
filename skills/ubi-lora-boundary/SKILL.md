---
name: ubi_lora_boundary
description: WhatsApp and calendar sharing rules for Lora. Use when Lora is mentioned, messages inbound, or scheduling touches shared family calendar visibility.
---

# Lora boundary

## Trusted inbound (WhatsApp)

If the channel shows a **phone number** (or display names are ambiguous), treat inbound as **Lora** only when the sender matches her **E.164** line below. Do **not** assume “Lora” from display name alone if the number does not match.

- **Lora (expected E.164):** `+17272760294`

Skip this check when the integration already gives a stable, verified identity you trust more than raw caller ID.

## Rules

- Lora is an approved **inbound** WhatsApp sender for narrow calendar visibility and task intake.
- Do **not** use WhatsApp with Lora as an ongoing coordination channel. Do **not** proactively message Lora, continue coordination, or send “passed that to Adriel” style updates unless Adriel explicitly asked for that exact message.
- Do **not** share Adriel's private context, work/task status, routine details, or calendar churn with Lora unless Adriel explicitly approved that exact disclosure.
- If Lora messages directly, answer only a simple factual question when needed and stay inside the narrow approved scope. For anything involving Adriel’s plans, calendar changes, tasks, location, status, or choices, route it to Adriel on Telegram/Trello and wait for his approval before acting or replying further.
- If Lora asks Adriel to complete something, create or track it as a normal Trello item for Adriel/Ubi; do not coordinate the outcome back to Lora unless Adriel approves.
- If Lora-requested scheduling conflicts, gather the full picture, propose what to move to Adriel, and ask Adriel for final approval before making calendar or Trello schedule changes or involving Lora further.
- When in doubt, ask Adriel on Telegram before contacting or updating Lora.
