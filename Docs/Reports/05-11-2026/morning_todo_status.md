# Morning TODO / Action Sweep

Updated: 2026-05-11 12:40 UTC

## Completed this sweep
- Checked memory/workspace status files and refreshed the Trello board snapshot as source of truth.
- Current Trello open-list counts: Backlog 0, Scheduled 47, Routine 20, Adriel Focus 2, Blocked 0, Reschedule 0, Missed 0, Done 7.
- Ran Trello due confirmation check: `NO_PROMPTS`.
- Ran Trello 2-week deadline check: 0 missing start dates, 0 escalations.
- Rechecked active job leads without submitting anything:
  - Versapay QA Engineer: live, HTTP 200.
  - Reveal Technology QA Engineer: live, HTTP 200.
  - Termgrid Manual QA Engineer: still closed/stale, HTTP 404.
- Rechecked SP Tech Repair preview: live/responding at https://sptechrepair-ubi-preview.netlify.app, HTTP 200. No production changes made.
- Checked Google Workspace access in this cron runtime: `gog auth list` works for `ubitheai@gmail.com`, but only Ubi's primary calendar and US holidays are visible.

## Today’s Trello-scheduled anchors found for Mon 2026-05-11 MDT
- 8:30-9:30 AM - Submit timesheet - Trello: https://trello.com/c/A6yewXiM
- 10:30-10:50 AM - Dog walk - Trello: https://trello.com/c/MdoAlUT5
- 12:25-1:00 PM - Sciatica routine - Trello: https://trello.com/c/n1HVFQdX
- 6:40-6:55 PM - Configure OpenClaw memory persistence - Trello: https://trello.com/c/hfRzIk3u
- 7:00-7:20 PM - OpenClaw 101 onboarding checklist - Trello: https://trello.com/c/M628rZpf
- 7:20-7:40 PM - Scheduled workflow template - Trello: https://trello.com/c/Ko2qxB1W
- 7:40-8:00 PM - Message automation preflight - Trello: https://trello.com/c/36W9Sqjr
- 8:00-8:20 PM - Model-role cost guardrails - Trello: https://trello.com/c/AT3dJUJE
- 8:20-8:40 PM - Memory hygiene workflow - Trello: https://trello.com/c/LXeoYMEw

## Important blockers / decisions
- Calendar verification/editing blocker: current `gog` auth sees only `ubitheai@gmail.com` and US holidays, not Adriel's `adriellpz` calendar where the Trello-linked events live. I can read Trello descriptions but cannot safely verify or edit the live Google Calendar events from this runtime.
- Several older Scheduled/Routine cards from May 7-10 remain open, including resume/application review, SP Tech services/outreach, Xfinity admin, Colorado Clays, Planet Fitness May 9, and other weekend/admin items. Per Trello rules, do not move these to Done automatically. Adriel should mark Done, missed, reschedule, or leave pending.
- Job applications are still ready for review but not submitted. Final submit requires Adriel approval.
- Money/account actions such as timesheet, Xfinity, Ollo, payments, tax deductions, purchases, and credit/admin changes require Adriel action or explicit approval.

## Job search / applications
- Best first application remains Versapay QA Engineer, live and ready for Adriel review.
- Reveal Technology QA Engineer remains live and ready for Adriel decision/review.
- Termgrid remains stale/closed unless the posting reopens.
- Next Scheduled job-application block visible in Trello: Sat May 16, 11:30 AM-12:30 PM MDT.

## SP Tech Repair / client work
- Preview is live: https://sptechrepair-ubi-preview.netlify.app
- Do not change live production without approval.
- Screenshot QA blocker remains: Playwright Chromium dependency `libnspr4.so` is missing; likely fix requires elevated dependency installation.
- SP Tech services page and outreach cards from Sun May 10 are still open, so they need Done/missed/reschedule/pending clarification.

## Sciatica / workouts
- Today has dog walk and sciatica routine cards.
- Next Planet Fitness cards visible: Wed May 13 and Sat May 16.
- Sciatica-smart rule applies: switch to walking/mobility if pain spikes.

## Credit card / admin
- Credit/admin routine is scheduled Thu May 14.
- Submit timesheet is scheduled today at 8:30-9:30 AM MDT.
- No payment, purchase, account, or payroll changes were made.

## Routine / date planning
- Fun date / wife time and Date with Lora remain Routine items for Sat May 16.
- Because Adriel's live calendar is not visible to Ubi's current `gog` account, Trello descriptions were used for anchors and should be treated as best-effort until calendar access is restored.
