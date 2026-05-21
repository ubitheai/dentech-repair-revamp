# Human-in-the-middle application handoff prototype

Goal: Ubi fills/reaches review point, then pauses for Adriel to review, solve CAPTCHA/hCaptcha/2FA, and decide final submit. No CAPTCHA bypass services.

## Prototype scripts

Create handoff packet and open URL in managed browser:

```bash
human_in_middle/scripts/create_handoff.py \
  --url 'https://jobs.lever.co/example/apply' \
  --label 'company-role-review' \
  --review-file '/home/node/.openclaw/workspace/example_application_draft.md' \
  --notes 'Review before final submit.'
```

Complete packet after Adriel replies:

```bash
human_in_middle/scripts/complete_handoff.py <packet-json-or-id> --status submitted --notes 'Adriel submitted after captcha.'
```

## Current limitation
The local OpenClaw managed browser can be controlled by Ubi, but it does not yet produce a safe public live-control URL for Adriel. Best likely production options:

1. Browserless Hybrid Automation: creates a short-lived `liveURL`, supports human control, and emits completion events.
2. Browserbase remote browser/session handoff: similar remote-browser workflow, needs account/API key.
3. Build an OpenClaw-native live view/control surface: possible later, but more engineering/security work.

## Safety rules
- Ubi may fill forms and prepare application state.
- Ubi must stop before final submit.
- Human completes CAPTCHA/hCaptcha/2FA and final-submit decision.
- Ubi records result and follow-up status.

## Browserbase live handoff mode

This is the production-style free-plan test path. It requires:

- `BROWSERBASE_API_KEY`
- Optional: `BROWSERBASE_PROJECT_ID`

Run:

```bash
BROWSERBASE_API_KEY=... \
BROWSERBASE_PROJECT_ID=... \
node human_in_middle/scripts/browserbase_live_handoff.mjs \
  --url 'https://example.com' \
  --label 'test-live-handoff' \
  --wait-seconds 900
```

Expected output includes:

- `sessionUrl`: Browserbase session inspector URL
- `debuggerUrl`: live/debug URL if Browserbase exposes it via API
- packet files in `human_in_middle/state/`

Default behavior sets `solveCaptchas: false` so Adriel remains the human CAPTCHA/review/final-submit gate. Add `--solve-captchas` only if intentionally testing Browserbase auto-solving; Ubi should not use that for job applications without explicit approval.
