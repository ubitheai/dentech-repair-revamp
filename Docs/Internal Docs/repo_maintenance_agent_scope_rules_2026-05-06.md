# Repo-maintenance agent scope and approval rules

Created: 2026-05-06 UTC
Parent Trello card: https://trello.com/c/RTT0zQS0
Child scope card: https://trello.com/c/Sey3AzqH

## Intended outcome
Create a maintenance/devops/security agent workflow for Ubi/OpenClaw work that can inspect the current workspace/repo, propose improvements, and prepare safe changes while preserving Adriel approval over risky, external, paid, credential, or final-submit actions.

## Core responsibilities
1. Inventory current codebase, helpers, hooks, cron jobs, services, docs, configs, dependencies, state files, and deployment/runtime assumptions.
2. Run best-practice checks for code quality, tests, lint/build gates, documentation freshness, dependency hygiene, maintainability, and config drift.
3. Run security-oriented checks for dependencies, secrets exposure patterns, permissions, token handling, containers, hooks/cron, and external integrations.
4. Identify UBI-required changes and separate them into safe internal edits versus approval-gated changes.
5. Perform scheduled research from trustworthy sources, cite findings, dedupe against current knowledge, and convert relevant findings into Trello cards or PR proposals.
6. Prepare changes on separate branches when Git/GitHub access exists; never touch protected branches directly.
7. Maintain an audit trail in Trello: evidence, assumptions, commands/checks run, result, next step/blocker.

## Explicit non-goals / boundaries
- Do not self-replicate, create new autonomous long-running agents, or change system/developer prompts or safety rules.
- Do not bypass OpenClaw approvals, credential boundaries, gateway safeguards, or user-controlled lists such as Adriel Focus.
- Do not perform paid actions, purchases, final submissions, destructive external changes, account/security setting changes, credential creation/rotation, or production deployment without explicit approval.
- Do not archive/close Trello cards; move only genuinely completed work to Done for Adriel review.
- Do not move anything into Adriel Focus unless Adriel explicitly asks.

## Safe actions the agent may perform without additional approval
- Read workspace files and existing local docs.
- Run low-risk inspection commands, dependency listings, and non-destructive audits.
- Create/update internal notes, checklists, reports, helper docs, and Trello comments.
- Make reversible local code/doc changes in the workspace when they do not touch credentials, paid services, production deployment, or protected branches.
- Create Trello child cards/checklists/comments that preserve source-of-truth state.
- Recommend changes and create draft patches/branches when Git access is configured and branch creation is allowed.

## Approval-gated actions
Require Adriel approval/access before:
- Installing paid tools or enabling paid cloud features.
- Creating, rotating, exposing, copying, or modifying credentials/tokens/secrets.
- Changing OAuth scopes, account security settings, webhook public endpoints, DNS, production hosting, or payment/account data.
- Deploying to production or merging to protected branches.
- Submitting job applications, payments, orders, account activations, or other final external submissions.
- Deleting data, archiving cards, closing cards, or making irreversible external changes.

## Child-card approval model
- Parent approval authorizes beginning the child workstream, but each child card still records its own scope, result, and completion evidence.
- A child card moves to Done only when the actual child outcome is complete, not just when a future plan exists.
- If a child outcome requires an external approval-gated step, the child remains active/blocked with a concrete next step and blocker comment.

## Trello/calendar rules that must be preserved
- Trello is source of truth for task state.
- Scheduled is the active timed-work list; every Scheduled card must have exactly one linked Google Calendar event.
- Backlog/Blocked are not parking lots; blockers must name the concrete missing input/access/approval and next step.
- Do not move cards to Done unless the requested outcome is actually complete.
- Do not alter Adriel Focus unless explicitly asked.

## Research workflow rule
Nightly research should be scoped and evidence-based:
- Prefer official docs, release notes, security advisories, dependency changelogs, OWASP/CISA/GitHub advisories, and primary vendor docs.
- Record date, source URLs, relevance, risk level, recommended action, and whether action is safe or approval-gated.
- Deduplicate against existing docs/Trello findings before creating new cards.

## PR / branch workflow rule
When Git/GitHub access exists:
- Branch naming: `ubi/repo-maintenance/<short-topic>-YYYYMMDD`.
- One risk-bounded change per branch/PR.
- PR body must include: problem, evidence, files changed, tests/checks run, rollback notes, approval needs, and related Trello card.
- If GitHub CLI/auth is unavailable, prepare local patch notes and comment the blocker.

## Initial implementation sequence
1. Complete scope/rules child.
2. Inventory current workspace/services/context child.
3. Define best-practice gates.
4. Define/run security audit workflow.
5. Define UBI-required-change workflow.
6. Define nightly research workflow.
7. Define separate-branch PR workflow.
8. Define operations/scheduling/logs/alerts/failure handling.
