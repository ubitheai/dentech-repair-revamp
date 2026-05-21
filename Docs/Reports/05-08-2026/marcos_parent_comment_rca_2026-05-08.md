# Marcos parent-card comment RCA

Date: 2026-05-08 UTC
Trello card: https://trello.com/c/RTT0zQS0

## Problem
Adriel asked why Marcos comments were still appearing on the repo-maintenance parent card after the rules said Marcos findings should not be child cards, linked cards, or attachments.

## Root cause
The rule update fixed the card-creation and attachment behavior, but it did not remove an older explicit instruction in the Marcos nightly cron prompt and master spec.

The conflicting instruction said Marcos should comment on the parent Trello card `RTT0zQS0` after each nightly run. That meant Marcos was following the cron payload correctly, even though it violated the newer intent that Marcos should file reports and let Ubi handle Trello follow-up.

In short: the parent-card comments kept happening because the live cron payload still contained an explicit parent-comment step.

## Evidence
- Parent card action history shows Ubi/Marcos-style nightly comments on `RTT0zQS0`, including 2026-05-08 08:34 UTC.
- The live cron job `4e624bd1-6b71-4922-8d22-3fa98bb002b5` contained a step instructing Marcos to comment on the parent card.
- The master spec also said the nightly setup writes reports and comments Trello-visible status on the parent card.
- The standalone-card rule existed, but it targeted new finding cards and attachments. It did not explicitly ban routine parent-card status comments until this fix.

## Fix applied
Updated:
- `/home/node/.openclaw/workspace/repo_maintenance_nightly_agent_prompt.md`
- `/home/node/.openclaw/workspace/repo_maintenance_agent_master_2026-05-06.md`
- `/home/node/.openclaw/workspace-marcos/AGENTS.md`
- live cron job `4e624bd1-6b71-4922-8d22-3fa98bb002b5` via `openclaw cron edit`
- persisted `/home/node/.openclaw/cron/jobs.json`

New rule:
- Marcos must not create Trello comments/cards/moves directly during routine nightly runs.
- Marcos writes the dated report and includes a concise Ubi handoff.
- Ubi reads the report, dedupes it against Trello, and decides whether to create standalone cards or comment on relevant current cards.
- Parent-card comments happen only if Ubi determines there is a real blocker, decision, failure, or new action item that needs Adriel's attention.

## Verification
- The live cron prompt now contains `Do not create Trello comments/cards/moves directly during routine nightly runs`.
- The live cron prompt now contains `Do not comment on the parent Trello card`.
- The old direct instruction `Comment on the parent Trello card` is absent from the live cron prompt.
- Cron JSON parsed successfully after the edit.

## Remaining note
Existing historical comments were not deleted. They are evidence of the prior behavior. Ubi can remove Ubi-owned clutter comments if Adriel explicitly wants cleanup.
