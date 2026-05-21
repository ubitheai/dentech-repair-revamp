# Trello Drive document audit — 2026-05-06

Scope: all Trello cards fetched from the Ubi Command Board, including open, Done, archived/closed, and completed cards returned by the Trello board API.

## Result
- Cards checked: 117
- Cards with local document references found: 12
- Missing Drive/shared document links after remediation: 0

## What was fixed
Uploaded missing user-readable documents into the shared Drive folder and added Drive document links back onto the relevant Trello cards.

Shared Drive folder:
https://drive.google.com/drive/folders/1HjykCJc_pCXWsgJZghX25WyYX9bFv90J

## Cards updated with Drive links
- `1wl6GmiE` — Fix the toilet — `toilet_repair_quick_checklist.md`
- `vlrMwZf0` — Review Reveal QA draft — `reveal_technology_qa_engineer_application_draft.md`
- `Xyv4yAJe` — Versapay review — `versapay_qa_engineer_application_draft.md`
- `z4KQ3Lx2` — Investigate Plex delegation — Plex investigation/planning docs
- `jRbv0DmU` — All cron jobs audited — `openclaw_cron_jobs_living_summary.md`
- `ESEjdKdP` — Priority title prefixes — `trello_calendar_workflow.md`
- `ELnaeY4s` — Trello memory explained — `MEMORY.md`
- `jDjrx3vB` — Priority bump scheduling — `AGENTS.md`
- `WMe1XVPx` — Keep Trello names stable — `trello_calendar_workflow.md`, `AGENTS.md`
- `aDwEKO3o` — Confirm actual hours / OT — `hours_worked_summary.md`
- `DG2nTOKK` — Share docs in Drive — `AGENTS.md`, `trello_calendar_workflow.md`
- `NZhbYb5K` — Done due = +24h — `trello_calendar_workflow.md`

## Rule now in force
If Ubi creates a document, report, checklist, audit, or plan that Adriel is expected to read, it must be uploaded to Google Drive, shared with Adriel, and linked on the relevant Trello card. Local workspace paths alone are internal-only.

## Verification
Re-ran the Trello document audit after remediation:

```json
{
  "cardsChecked": 117,
  "refs": 12,
  "uniqueMissing": [],
  "missing": []
}
```
