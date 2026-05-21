# Jira pivot feasibility study

Date: 2026-05-10 UTC
Card: https://trello.com/c/i6HzHTsw

## Bottom line

Feasible, but I do not recommend a full pivot right now. The safer move is a small Jira pilot for software/client/dev work while keeping the current Trello system as the source of truth for Adriel's personal schedule, routines, and Ubi automation until a pilot proves Jira reduces friction.

## Why

The current board is not just a task board. It is wired into Ubi workflows: Trello webhooks, list-state rules, Calendar to Trello 1:1 links, card covers/priority labels, safe move protections, Scheduled/Reschedule/Missed handling, and Adriel Focus protection. A full Jira pivot would be technically possible, but it would be a workflow migration plus automation rebuild, not just an import.

## Pros of moving to Jira

- Better for software/project work: issue types, epics, bugs, sprints, releases, dependencies, and richer workflow rules.
- Better reporting: dashboards, filters/JQL, burndown-style views, and stronger project tracking.
- Better developer ecosystem: GitHub/Bitbucket links, PR/deployment visibility, and engineering-oriented workflows.
- More formal permissions and auditability than a lightweight Trello board.
- Trello import exists: Atlassian documents a direct Trello importer into Jira, with imported data landing in a Kanban board.

## Cons / risks

- Higher operational complexity: Jira is heavier than Trello for everyday personal execution.
- Automation rebuild: Ubi's current Trello hooks/scripts and calendar rules would need equivalent Jira webhooks/API handling.
- Migration cleanup: users, statuses, labels/covers, custom fields, comments, checklists, attachments, and calendar links may not map cleanly.
- More friction on mobile/quick capture compared with Trello.
- Cost may rise if Jira paid features are needed. Trello's official pricing page lists Free, Standard at $5/user/month annually, Premium at $10/user/month annually, and Enterprise at $17.50/user/month annually. Jira has a Free tier, but paid Jira pricing should be verified on Atlassian before purchase because the pricing page is dynamic.
- Risk to current routines: health, schedule, relationship, and admin cards are working because Trello is lightweight and visible.

## Feasibility rating

- Technical feasibility: High.
- Workflow fit for dev/client projects: Medium-high to high.
- Workflow fit for personal/routine/calendar work: Low to medium.
- Migration risk: Medium-high if done all at once.
- Recommended approach: phased pilot, not full migration.

## Recommended plan

1. Keep Trello as source of truth for now.
2. Create a Jira Free sandbox project only if Adriel wants to test it.
3. Pilot Jira with one bounded category, such as SP Tech/client work, repo maintenance, or job-search application pipeline.
4. Map Trello lists to Jira statuses before importing anything.
5. Test a duplicate/sandbox import, not the live board first.
6. Run the pilot for 1-2 weeks.
7. If Jira clearly improves execution, create a proper migration card and have Marcos rebuild/PR the automation changes.

## Rough effort

- Feasibility/pilot setup: 2-4 hours.
- One-board sandbox import and cleanup: 4-8 hours.
- Ubi automation parity rebuild: likely 20-40+ hours depending on how much Calendar/Trello behavior must be reproduced in Jira.
- Full migration with validation: likely multiple days, because calendar links and automation safety rules need verification.

## Decision

My recommendation: do not pivot the whole system today. Pilot Jira for dev/client work only, then decide from evidence.

Sources checked:
- Atlassian Jira Trello importer: https://support.atlassian.com/jira-software-cloud/docs/import-data-directly-from-trello-into-jira/
- Trello pricing: https://trello.com/pricing
- Jira pricing page: https://www.atlassian.com/software/jira/pricing
