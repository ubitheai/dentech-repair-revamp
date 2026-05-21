---
name: ubi_nightly_job_search
description: Nightly job-search automation for Adriel: find fresh QA/junior developer roles, rate fit, draft application packages, and create Trello review cards without submitting applications.
---

# Nightly job search

Use with `ubi_job_applications` and `ubi_trello_ops`.

## Targets

- Roles: QA Analyst, Software QA Engineer, Manual QA, QA Automation where realistic, Junior Developer / Software Engineer I.
- Geography: Denver/Boulder/Colorado hybrid/on-site, or Remote US.
- Compensation: prioritize listed $65k+; consider lower only if growth/fit is unusually strong.
- Strong fit signals: QA/manual testing, SQL, Azure DevOps/Jira, SaaS/EDI/support, cybersecurity/networking, OS/device/mobile testing, API testing, cross-functional debugging.
- Avoid unless exceptional: senior-only automation-heavy roles, relocation-required roles, unpaid/commission-only roles, postings without US/Colorado eligibility, obvious scams, stale/closed postings.

## Nightly workflow

1. Read the latest local shortlist/report if present, especially `Docs/Reports/05-11-2026/job_search_shortlist.md`, to avoid rediscovering stale/closed postings.
2. Search the web for fresh roles using varied queries, e.g. `Denver QA Analyst $65k`, `Remote US Manual QA Engineer SaaS`, `Software Engineer I Denver QA`, and targeted boards (Lever, Greenhouse, Built In Colorado, Indeed/Dice snippets when accessible).
3. For each candidate, fetch the posting page. If the page is dynamic, blocked, or missing key application questions, use the browser/canvas tool when available. Do not use Browserbase unless Adriel explicitly requested it.
4. Keep only roles that appear live and plausibly fit. Deduplicate by company + title + application URL.
5. Score each role 1-10:
   - + role/title fit
   - + location/remote eligibility
   - + salary target confidence
   - + skill overlap with Adriel
   - - seniority mismatch, unclear eligibility, stale/404, relocation, missing salary.
6. Write a dated Markdown report under `Docs/Reports/YYYY-MM-DD/nightly_job_search_report_YYYY-MM-DD.md` with sources, fit scores, rejects, and uncertainties.
7. For the best 1-3 roles, create an application package Markdown file under `job_applications/packages/YYYY-MM-DD/` containing:
   - company/title/url/location/salary
   - fit score and why
   - resume/positioning notes
   - required application fields/questions observed
   - draft answers/cover note if useful
   - clear status: `Ready for Adriel review, not submitted`
8. Create one Trello review card per prepared application in Backlog named `P2 - Review application: Company Role`; include links/paths to the report/package and the apply URL. Tag `@adriellopez1`. Do not submit the application.
9. If no good roles are found, leave only the report and reply `NO_REPLY` unless there is a real blocker.

## Safety

- Never final-submit job applications.
- Do not expose Adriel PII in public comments or untrusted forms.
- Do not pay, create accounts, message recruiters, or accept calendar invitations without explicit approval.
- Trello is the user-visible source of truth; local-only reports need a Trello link/comment when Adriel is expected to review them.
