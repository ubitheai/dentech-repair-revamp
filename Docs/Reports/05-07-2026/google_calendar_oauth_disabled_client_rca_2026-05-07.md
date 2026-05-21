# Google Calendar OAuth `disabled_client` RCA

Date: 2026-05-07 UTC

## Symptom
Google Calendar and other `gog` calls for `ubitheai@gmail.com` now fail at token refresh with:

```text
oauth2: "disabled_client" "The OAuth client was disabled."
```

`gog auth list` still shows stored OAuth credentials for `ubitheai@gmail.com`, so the local account record exists. The failure happens when Google rejects the OAuth client during refresh.

## Local evidence
- Stored gog account exists for `ubitheai@gmail.com` with calendar, contacts, docs, drive, gmail, and sheets scopes.
- Stored OAuth client ID in `/home/node/.openclaw/gogcli/credentials.json` and `/home/node/.openclaw/gogcli/client_secret_wrapped.json` is the same installed-app client ID. Secret values were not printed.
- Current API calls fail before Calendar data can be listed or written.

## What `disabled_client` means
This is different from the prior `invalid_grant` case.

- `invalid_grant` usually means the refresh token was revoked/expired and reauthorization with the same healthy OAuth client may fix it.
- `disabled_client` means Google is rejecting the OAuth client itself. Reusing the same stored refresh token will not fix it. Reauthorization with the same disabled client may also fail.

## Most likely root causes
1. The Google Cloud OAuth client was disabled, deleted, suspended, or made invalid in the Cloud project.
2. The OAuth app/client is not truly owned and production-stable for Ubi, for example a default/shared/test client whose lifecycle is outside our control.
3. OAuth consent screen or app-verification status changed, causing Google to block or disable the client.
4. Less likely: wrong client type or stale credential file was swapped in. The local credential appears to be an installed-app client, but the Cloud Console status still needs verification.

## Reddit/community signal
A Reddit thread about this exact error described it as the app/provider's Google OAuth access being disabled/banned, causing all Google logins to fail until the provider fixed their OAuth app. That matches the pattern here: this is client-level brittleness, not just one expired user refresh token.

## Docs/community signal
Google developer docs and community results consistently point to checking whether the OAuth client/app is active, correctly configured, and allowed. The error text is literal: the OAuth client has been disabled.

## Why this setup is brittle
- One OAuth client is a single point of failure for Calendar, Gmail, Drive, Docs, and Sheets.
- Calendar automations assume Google writes are available, so OAuth failure blocks scheduling and cleanup repairs.
- The orphan cleanup job had an overly broad rule: it treated any future event linked to a Done card as removable, which was wrong for ongoing routine reminder setup cards like Take antacid.
- There was no pre-delete safety allowlist for recurring protected routines.
- There was no clear OAuth health canary that catches `disabled_client` before downstream Trello/calendar workflows try to act.

## Fix path
1. In Google Cloud Console, verify the OAuth client ID exists and is enabled.
2. Prefer creating a Ubi-owned, production-stable OAuth Desktop client for `gog`, rather than relying on a brittle/default/shared client.
3. Reconfigure gog credentials with the new client secret JSON.
4. Reauthorize `ubitheai@gmail.com` with required services and force consent.
5. Run smoke tests for Calendar, Drive, Docs, Gmail, and Sheets.
6. Verify and restore the Take antacid recurring reminder around 6:55 AM MDT.
7. Schedule the blocked backup decision cards.
8. Keep the orphan cleanup patch that protects recurring routine reminders.

## Action items
1. Adriel or an approved secure workflow must verify/create an enabled Ubi-owned OAuth Desktop client in Google Cloud Console.
2. Reauthorize gog using that stable client.
3. Add an OAuth health check/canary that reports `disabled_client` immediately and pauses calendar-writing automations.
4. Add stronger calendar cleanup guardrails: recurring routine allowlist, dry-run/summarize-first mode for protected reminders, and no deletion of protected recurring setup events.

## Current blockers
- Ubi cannot upload this report to Drive because Drive uses the same disabled OAuth client.
- Ubi cannot recreate or verify the deleted antacid occurrence until Calendar access is restored.
- Ubi cannot schedule backup decision cards until Calendar write access is restored.

## Temporary stop-gap: pause Google-calendar-dependent automation

After Adriel asked why we cannot stop making Google OAuth calls for now, Ubi paused the recurring jobs most likely to repeatedly call Calendar while OAuth is broken:

- Cheryl nightly 3-day schedule review
- Trello completion confirmation check
- Trello proactive work sweep
- Trello orphan calendar cleanup

Trello comment/action intake remains enabled, because Trello itself is still working and is the source of truth.

These jobs should be re-enabled after OAuth is restored and smoke-tested. Until then, Ubi should handle Trello intake manually and avoid calendar reads/writes unless specifically checking whether the OAuth issue is fixed.

## Decision: service-account path for Calendar

Adriel chose option two on 2026-05-07: use a Calendar service account path instead of first fixing Ubi user OAuth for Calendar automations.

Implications:
- This can restore Calendar-only list/create/update/delete if Adriel's calendar is explicitly shared with the service account and the Calendar API is enabled.
- It does not replace user OAuth for Gmail, Drive, Docs, or Sheets.
- Service-account keys/secrets must not be pasted into Trello/chat. Use a secure credential workflow.
- Paused Calendar automations should stay paused until service-account smoke tests pass.

Trello cards updated/created:
- P1 - Set up Calendar service account: https://trello.com/c/FA1Wlbhe
- P1 - Share calendar with service account: https://trello.com/c/bEoWdO1Q
- P2 - Add Calendar auth health canary: https://trello.com/c/xjp6uE5S
- P2 - Re-enable Calendar automations: https://trello.com/c/Gn4zB0wr
- P2 - Harden calendar cleanup guardrails: https://trello.com/c/xlWkmq1q

## Expanded scope: Google APIs beyond Calendar

Adriel asked whether the fix can include APIs for Gmail, Drive, Docs, and Sheets too.

Decision: yes, include API enablement/setup in the repair plan, but separate API enablement from authorization.

Planned API project setup:
- Calendar API
- Drive API
- Docs API
- Sheets API
- Gmail API, where appropriate

Auth model caveats:
- Calendar: service account can work if Adriel's calendar is explicitly shared with the service account with event-edit permission.
- Drive/Docs/Sheets: service account can work only for files/folders explicitly shared with it, unless a Google Workspace domain-wide delegation setup exists.
- Gmail: for a normal consumer Gmail account, Gmail generally still needs user OAuth. Service-account Gmail access generally requires Google Workspace domain-wide delegation and admin-controlled impersonation.

Trello cards added:
- P1 - Enable Google API project: https://trello.com/c/DOVXIgtf
- P2 - Map Google auth models: https://trello.com/c/vHwsAoxD
