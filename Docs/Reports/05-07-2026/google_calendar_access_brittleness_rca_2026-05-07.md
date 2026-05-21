# Google Calendar access brittleness RCA — 2026-05-07

Trello card: https://trello.com/c/7HaEZhh9 (`P1 - Restore Google Calendar access`)

## Current reproduced failure

Commands run with the normal gog environment:

```bash
export PATH=/home/node/.openclaw/tools/gogcli:$PATH
export XDG_CONFIG_HOME=/home/node/.openclaw
export GOG_KEYRING_PASSWORD="$(cat /home/node/.openclaw/credentials/gog-keyring-password)"
gog auth list --json --no-input
gog calendar events adriellpz@gmail.com --account ubitheai@gmail.com --days 1 --json --no-input --max 1
```

`gog auth list` still shows `ubitheai@gmail.com` stored with calendar/drive/gmail/docs/sheets scopes, created `2026-05-06T18:27:22Z`.

Calendar API access fails before reading events:

```text
failed to get primary calendar: ... base token source: oauth2: "disabled_client" "The OAuth client was disabled."
```

This is stronger than the earlier `invalid_grant` symptom. It points at the OAuth client itself being disabled/deleted/rejected, not merely a locally stale keyring entry.

## Why this is brittle

1. **Single OAuth client dependency.** gog currently uses the stored `default` OAuth client/token bucket. If Google disables that client, every stored refresh token under it becomes unusable at once.
2. **User OAuth is revocable by design.** Google documents that refresh tokens can expire or be revoked for user actions, policy settings, security heuristics, unused tokens, password changes with Gmail scopes, token-count limits, and external testing-mode behavior.
3. **External/testing OAuth apps are especially fragile.** Developer/community writeups and Reddit threads repeatedly point to 7-day refresh-token expiry when the OAuth app is External + Testing.
4. **Automation currently discovers breakage at action time.** Calendar/Trello workflows only find out when a real calendar operation is attempted, so unrelated Trello tasks become blocked by auth state.
5. **Broad scopes increase blast radius.** The current auth bucket includes Gmail, Calendar, Drive, Contacts, Docs, and Sheets. That is convenient, but reauth/security review/revocation affects many helpers together.

## Evidence checked

- Local gog auth inventory: stored account exists, scopes are present, keyring is readable.
- Live Calendar read: fails with `disabled_client`.
- Google OAuth docs: Google APIs require OAuth clients; access tokens are short-lived; refresh tokens are the long-lived mechanism and can expire/revoke for multiple reasons.
- Nango OAuth research: `invalid_grant` is final for a refresh token; common causes include Testing mode 7-day expiry, user revocation, unused 6 months, password changes with Gmail scopes, token limit, admin/time-bound policies, and undocumented security heuristics.
- Reddit/community examples: recurring `invalid_grant`/Calendar token expiry threads commonly resolve to reauthentication and/or moving OAuth app out of Testing; `disabled_client` examples mean the client itself is no longer accepted by Google.

## Root cause hypothesis

Most likely immediate root cause: the OAuth client currently used by gog (`default`) has been disabled in Google Cloud / by Google policy, so existing refresh tokens cannot be exchanged.

Secondary likely cause for repeated brittleness: the setup relies on a user OAuth client/token rather than a managed, monitored production OAuth setup with scoped auth buckets and proactive health checks.

## Concrete next steps

1. In Google Cloud Console, inspect the project/client used by gog:
   - OAuth client status: enabled/not deleted
   - OAuth consent publishing status: Production vs Testing
   - Calendar API enabled
   - redirect URI/client type compatible with gog's current flow
2. If the old client is disabled or untrusted, create/enable a fresh Desktop/Web OAuth client for gog and configure gog to use it as a named client/token bucket.
3. Reauthorize `ubitheai@gmail.com` with `--force-consent` and the required scopes only.
4. Verify with:
   - `gog auth doctor --check --json --no-input --account ubitheai@gmail.com`
   - `gog calendar events adriellpz@gmail.com --account ubitheai@gmail.com --days 1 --json --no-input --max 5`
5. Add a low-noise daily auth smoke check that alerts on `disabled_client`, `invalid_grant`, or `admin_policy_enforced` before calendar work is due.
6. Split scopes where practical: Calendar-only bucket for calendar automation; Drive/docs/sheets separate; Gmail separate. This reduces revocation blast radius.

## Blocker

I cannot fix `disabled_client` from here without Google Cloud OAuth client access or new OAuth client credentials/reauthorization. Do not paste client secrets, tokens, auth codes, or redirect URLs into Trello/chat.
