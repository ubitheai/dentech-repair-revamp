# Human-in-the-middle automation research summary

## Problem
For job applications, Ubi can fill forms and prepare drafts, but must stop before final submit and cannot bypass CAPTCHA/hCaptcha/2FA. Adriel wants a link/session already loaded at the right page so he can review, solve CAPTCHA, and submit.

## Best pattern found: hybrid automation
Browserless documents this exact pattern: pause automation, generate a secure one-time live URL, let a human control the browser for login/2FA/CAPTCHA/review, then resume automation after completion.

Key notes from Browserless docs:
- Hybrid Automation is paid-plan only.
- It creates a `liveURL` through CDP.
- The live URL does not expose the API token.
- It can wait for a `Browserless.liveComplete` event or close programmatically when a success selector appears.
- It is explicitly intended for login flows, 2FA, CAPTCHAs, or human judgment.

Browserbase markets similar capabilities for forms, CAPTCHA/login prompts, and dynamic form filling, but needs account/API details.

## Prototype created locally
Created local prototype under:
- `/home/node/.openclaw/workspace/human_in_middle/README.md`
- `/home/node/.openclaw/workspace/human_in_middle/scripts/create_handoff.py`
- `/home/node/.openclaw/workspace/human_in_middle/scripts/complete_handoff.py`
- `/home/node/.openclaw/workspace/human_in_middle/state/`

Smoke test created a handoff packet and loaded the Browserless hybrid automation docs in the managed OpenClaw browser:
- `/home/node/.openclaw/workspace/human_in_middle/state/20260505T014423Z-browserless-hybrid-research.md`
- `/home/node/.openclaw/workspace/human_in_middle/state/20260505T014423Z-browserless-hybrid-research.json`

## Current limitation
OpenClaw's local managed CDP browser is not currently exposed as a safe external live-control URL for Adriel. It can be controlled by Ubi and inspected via snapshots, but a Telegram-clickable human-control link requires either:

1. Browserless Hybrid Automation account/API token (likely fastest path), or
2. Browserbase account/API key, or
3. Building an OpenClaw-native live browser viewer/control surface with auth, expiry, and private-network protections.

## Recommended implementation path
Phase 1 local prototype: use `create_handoff.py` to create review packets and pause status. Adriel reviews via screenshots/snapshots or a manually opened URL if no CAPTCHA.

Phase 2 production handoff: add Browserless or Browserbase credentials. Ubi opens/fills app in remote browser, gets short-lived live URL, sends link to Adriel, waits for completion, then records status.

## Safety policy
- No CAPTCHA-solving/bypass APIs.
- Ubi may fill forms but stops before final submit.
- Human solves CAPTCHA/hCaptcha/2FA and approves or performs final submit.
- Ubi records the outcome and follow-up.

## Browserbase prototype added
Added `/home/node/.openclaw/workspace/human_in_middle/scripts/browserbase_live_handoff.mjs`.

It creates a Browserbase session, connects with Playwright over CDP, opens the target URL, asks Browserbase for debug/live URLs, writes JSON/Markdown handoff packets, and waits for the human review window.

Smoke test without credentials correctly reports missing `BROWSERBASE_API_KEY`. Next step is to add Browserbase free API key/project ID through env/secrets, then run the script against `https://example.com` or a real application URL.
