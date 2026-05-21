# Google account restore follow-up

Date: 2026-05-08 UTC
Trello: https://trello.com/c/W66RAn2i

## Trigger
Adriel confirmed Ubi's Google account appeal was approved and asked Ubi to follow up on anything that needed calendar access and clean the Trello board.

## Google access verified
`gog auth list` now shows `ubitheai@gmail.com` with services:

- calendar
- contacts
- docs
- drive
- gmail
- sheets

Smoke tests passed:
- Calendar read from `adriellpz@gmail.com` succeeded.
- Drive search succeeded.
- Google Sheets update succeeded.

## Calendar restoration work completed
- Recreated the protected daily `Take antacid` recurring reminder starting 2026-05-09 at 6:55 AM MDT.
- Corrected a bad Trello link on the past `Couples therapy` calendar event so it no longer points to `Upload therapy transcripts`.
- Re-enabled paused calendar-dependent crons:
  - Cheryl nightly 3-day schedule review: `66f8c6b6-cd26-418b-9af8-039ade2fc958`
  - Trello completion confirmation check: `244ab68a-bb03-4bf1-8d19-22d5caaa3b5d`
  - Trello proactive work sweep: `e272d1c9-6d5c-4618-a30f-7b1ec6bdd8c6`
  - Trello orphan calendar cleanup: `62814354-e0d8-4696-8f8f-3555f658322b`
- Added Google auth health canary cron: `9ce009b8-9698-402c-9fad-32f51ace4f01`.
- Ran orphan cleanup dry-run: checked 114 events, deleted 0, skipped 46 protected recurring routine instances.
- Ran calendar/Trello 1:1 audit over May 5-25 after cleanup: `issueCount: 0`.

## Hours tracker
- Synced local `hours_worked.csv` to Google Sheet:
  https://docs.google.com/spreadsheets/d/1d6EwbIplxVDbk3uE_nTW068eLqzpZUrLjrXDSpIDIAs/edit
- Updated local summary Google Sheets status.

## Trello cleanup completed
Moved to Done review because they are completed or superseded by restored Google access:
- `P1 - Gmail account appeal`
- `P1 - Restore Google Calendar access`
- `P2 - Re-enable Calendar automations`
- `P2 - Add Calendar auth health canary`
- `P2 - Harden calendar cleanup guardrails`
- `P1 - Set up Calendar service account`
- `P1 - Share calendar with service account`
- `P1 - Enable Google API project`
- `P2 - Map Google auth models`
- `P2 - Test free Outlook Graph`
- `P1 - Choose easy calendar API`
- `P1 - Request Teamup API key`

Moved `PARENT - Google Photos backup` from Scheduled to Blocked because it is a parent card, not timed work; child cards carry the actual scheduled steps. Concrete blocker remains backup/storage target and workflow approval.

Backlog is now empty. Blocked now contains only concrete blockers:
- encrypted backup implementation/cleanup path
- drive-time calendar automation boundary
- Google Photos parent decision/workflow blocker

## Remaining decisions/blockers
- Morning sweep still needs Adriel's confirmation for May 7 dog walk, sciatica routine, and OT block status.
- Radicale POC remains in Adriel Focus for Adriel-side work.
- Backup path still needs Adriel decision/approval before paid/credentialed implementation.
- Drive-time automation remains intentionally blocked unless Adriel explicitly re-approves a route/API/access path.
