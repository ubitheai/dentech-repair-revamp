# First unblock block: API/access setup

Scheduled: Tue 2026-05-05 9:00–9:45 AM America/Denver

Goal: give Ubi the minimum safe access needed to clear blocked setup cards.

## 1) GitHub CLI/token
Best: authorize `gh` on this machine or provide a fine-scoped token via secret storage, not chat.

Needed permissions depend on repo plan, but for SP Tech Repair repo setup usually:
- repo creation/access
- pushing code
- actions/status read if CI is used later

Ubi can test with:
- `gh auth status`
- `gh repo list`

## 2) 1Password service account token
Need a service account token stored as an environment/secret, not pasted in normal chat.

Ubi can test with:
- `op account list` / `op vault list` if CLI is configured
- read-only test against the intended vault/item only

## 3) Google Sheets API for hours tracker
Need Sheets API enabled for the Google Cloud/OAuth project used by Ubi/gog.

Likely project: `ubi-openclaw`

Ubi can test with:
- `gog sheets ...` or creating a small test sheet
- then migrate `hours_worked.csv` into a Google Sheet

## 4) Google Places API
Need Places API enabled and billing/key restrictions set safely for client lead research.

Ubi can test with a single low-volume query before doing any lead list generation.

## 5) Google Drive API
Need Drive API enabled for the same OAuth project/client Ubi uses with gog. If Drive is enabled after OAuth scopes changed, re-auth may be needed with Drive scope.

Ubi can test by creating a private Drive folder, uploading review docs, and sharing the folder with Adriel.

## Rule
Do not paste secrets into chat. Use configured OpenClaw secrets/env/credential files or a secure provider flow.
