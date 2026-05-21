# Ubi setup status — tools foundation

Updated: 2026-05-05 UTC

## Installed locally in persistent OpenClaw state
These are installed under `/home/node/.openclaw/tools` with symlinks in `/home/node/.local/bin`:

- `gh` GitHub CLI v2.92.0
- `op` 1Password CLI v2.34.0
- `goplaces` v0.4.0
- `codex` CLI v0.128.0 via npm prefix `/home/node/.openclaw/tools/npm-global`

When `PATH=/home/node/.local/bin:$PATH`, these skills show ready:
- `1password`
- `github`
- `gh-issues`
- `coding-agent`

`goplaces` still needs an API key.

## Still stuck / needs Adriel or environment setup

### Google Sheets API
`gog` has Sheets scope, but the OAuth project's Sheets API is not enabled. `gcloud` exists, but no account is logged in inside the container.

Needed:
- Enable `sheets.googleapis.com` on project `ubi-openclaw`, or
- Authenticate `gcloud` as an account with permission and run:
  `gcloud services enable sheets.googleapis.com --project ubi-openclaw`

After that, Ubi can create/migrate the hours tracker to a real Google Sheet.

### 1Password
CLI installed, but not signed in.

Needed:
- 1Password account/app integration or service account token.
- For server persistence, best env option is `OP_SERVICE_ACCOUNT_TOKEN` supplied via `.env`/secret manager, not pasted into chat.

### GitHub
CLI installed, but not authenticated.

Needed:
- GitHub auth token or `gh auth login` flow.
- For repo operations, grant access to the SP Tech Repair / OpenClaw-related repos.
- Best env option: `GH_TOKEN` or `GITHUB_TOKEN` supplied via `.env`/secret manager.

### goplaces
Binary installed, but missing API key.

Needed:
- `GOOGLE_PLACES_API_KEY` in `.env`/OpenClaw config.
- API key should have Places API (New), and possibly Routes API if directions are desired.

### PATH persistence
Current container PATH does not include `/home/node/.local/bin` by default. For true persistence after rebuilds, either:
- bake tools into `/usr/local/bin` using `infra/docker/Dockerfile.openclaw-ubi-tools`, or
- add `/home/node/.local/bin` to the container `PATH` in compose/env.

## Persistence helper
Created `/home/node/.openclaw/workspace/infra/docker/Dockerfile.openclaw-ubi-tools` to bake `gh`, `op`, `goplaces`, and `codex` into an image.
