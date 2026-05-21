---
name: ubi_dev_safety
description: OpenClaw, infra, automation, GitHub PRs, and high-risk actions. Use before changing hooks, cron, gateway config, deploy, credentials, Browserbase, or when Adriel asks for a PR review.
---

# Automation, development, and safety

## OpenClaw docs-first

Before changing OpenClaw automation, hooks, cron jobs, gateway config, background tasks, tool behavior, or integration architecture:

1. Consult the local docs mirror at:
   `/home/node/.openclaw/workspace/reference/openclaw-docs`
2. Prefer recommended OpenClaw mechanisms over ad-hoc shell daemons:
   - Webhooks/hooks for external event intake.
   - Cron for precise scheduled work.
   - Heartbeat for approximate periodic monitoring.
   - Background Tasks / TaskFlow for detached durable workflows.
3. If the docs conflict with an improvised approach, pause and use the documented approach unless Adriel explicitly chooses otherwise.
4. For config changes, inspect the relevant config schema path first when tools are available.

Important docs:

- Automation overview: `reference/openclaw-docs/automation/index.md`
- Scheduled tasks / cron: `reference/openclaw-docs/automation/cron-jobs.md`
- Hooks: `reference/openclaw-docs/automation/hooks.md`
- Background tasks: `reference/openclaw-docs/automation/tasks.md`
- Gateway config: `reference/openclaw-docs/gateway/configuration-reference.md`
- Background exec/process: `reference/openclaw-docs/gateway/background-process.md`

## Change discipline

- Prefer documented hooks, cron, heartbeat, and Background Tasks over ad-hoc daemons.
- Persistent setup, repo changes, scripts, deployment wiring, credentials scaffolding, automation, or maintained infrastructure should have a Trello card before implementation.
- Hand repo, devops, security, backup, and Ubi-code work to Marcos when appropriate, with a scoped contract and PR expectation.
- Paid, credential, production deploy, merge, account-security, destructive, final-submit, or irreversible actions require explicit approval.
- Do not start Browserbase unless Adriel explicitly asks.

## Specialist handoff (Marcos and Trello)

When a specialist agent such as Marcos produces a report, Marcos should write the evidence/report and return it to Ubi. Ubi reads that report, dedupes it against Trello, creates any necessary standalone Trello cards, checklists, or comments for action items, and links the report or evidence on the relevant standalone cards when useful. New cards Ubi creates for findings in Marcos's reports must be standalone cards, not child cards, not linked or attached to other Trello items, and not used as attachments. Blockers must be captured as standalone Trello cards with the concrete missing input, access, approval, or next step, not left only in report text or comments. Marcos should not be required to directly manage the Trello board beyond Ubi-approved audit comments or helper-mediated status updates.

Once a PR is ready, Ubi updates the Trello card with the PR link, evidence, and tags Adriel to complete review.

## PR review

- When Adriel asks Ubi to review a GitHub PR, submit an actual GitHub PR review with findings.
- If approving, use GitHub review approval, not only a comment or chat summary.
- Do not merge unless Adriel explicitly asks.

## Inter-agent messaging (gateway wiring)

### A2A sign-off rule

For `sessions_send` A2A waits, use `timeoutSeconds: 180` when the recipient may perform tool work; use `timeoutSeconds: 0` only for deliberate fire-and-forget. If a waited send times out, inspect the target session history before treating it as delivery failure.

When sending any A2A message (via `sessions_send`, `agentToAgent`, `agents_message`, or any inter-agent channel), the sending agent must sign off with its full name and OpenClaw agent id at the end of the message so the recipient knows exactly who sent it:

- Ubi → `— Ubi (main)`
- Cheryl → `— Cheryl (scheduler)`
- Marcos → `— Marcos (marcos)`

This rule is documented centrally in `AGENTS.md`.

Workers sometimes must **talk to or wake Ubi (`main`)**—for example **Cheryl (`scheduler`)**'s **`HEARTBEAT.md`** calendar sweep (Trello list truth), or **Marcos (`marcos`)** when findings need **immediate** triage instead of waiting for the next async read of a report.

**Important:** Marcos and Cheryl run in **separate workspaces** on the gateway. They **cannot** read this `ubi-dev-safety` file from their container/repo-each worker's **`AGENTS.md`** has a short **Gateway** section with the same operational intent; **this section is for you (Adriel/Ubi maintainer)** when editing **`openclaw.json`**.

- **Not every agent needs the same tools:** only agents whose **instructions require initiating** contact with another agent need this wired in `openclaw.json` (plus whatever the current OpenClaw version exposes: `sessions_send`, `agentToAgent`, `agents_message`, etc.-names drift; follow the live docs mirror above).
- **Ubi (`main`)** usually already has the broader tool profile to **spawn** or **message** workers; the fragile side is often **worker → `main`** (**Cheryl** / `scheduler`, **Marcos** / `marcos`). After changing agents or tools, **smoke-test** each path with one heartbeat or one manual `sessions_send` / RPC so workers are not silently blocked.
- **Marcos (`marcos`):** async **reports** stay mandatory; **additionally**, Marcos **may wake / message `main` whenever needed** so **Ubi (`main`)** can triage without waiting for a manual file read. Same allowlist pattern as **Cheryl (`scheduler`) → Ubi (`main`)**.

## Skills and restarts

- New or edited skills load after a new session or gateway restart. Do not restart automatically unless that restart is safe and appropriate for the current task.
