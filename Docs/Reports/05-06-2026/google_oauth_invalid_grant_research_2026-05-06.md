# Google OAuth `invalid_grant` research — 2026-05-06

Related Trello cards:
- Calendar investigation: https://trello.com/c/mSOkm7qr
- OAuth blocker: https://trello.com/c/td8sbOVL

## Symptom observed
`gog calendar events ... --account ubitheai@gmail.com` fails while fetching the primary calendar:

```text
invalid_grant / Bad Request
```

`gog auth list` still shows a stored OAuth account for `ubitheai@gmail.com`, and `gog auth doctor` can read the keyring token, but API calls fail when gog tries to exchange the refresh token for an access token.

## Meaning
For Google OAuth, `invalid_grant` during refresh means the stored refresh token is no longer usable. Retrying the same token generally will keep failing. The fix is to get and store a new refresh token by re-running OAuth authorization.

## Likely causes
Google's documented causes include:
- User revoked the app's access from the Google Account permissions page.
- OAuth app is External + Testing; refresh tokens can expire after 7 days.
- Password change on an account with Gmail scopes can revoke tokens.
- Refresh token unused for 6 months.
- Too many refresh tokens for the same user/client; Google invalidates older ones.
- Admin/security policy or Google security heuristics revoked it.

For our case:
- The keyring is readable, so this is not primarily a keyring password problem.
- The Calendar API request reaches Google's token refresh path, so this is not a missing `gog` binary/path problem.
- The likely immediate fix is reauthorization.
- To prevent recurrence, check the Google Cloud OAuth consent screen. If it is External + Testing, move to Production if appropriate, then reauthorize. If credentials were created before switching to Production and tokens still expire, create a fresh OAuth desktop client and reauthorize with that client.

## Safe fix steps
Do **not** paste tokens, client secrets, authorization codes, or redirect URLs into Trello/chat.

1. Reauthorize Ubi's Google account with gog:

```bash
export PATH=/home/node/.openclaw/tools/gogcli:$PATH
export XDG_CONFIG_HOME=/home/node/.openclaw
export GOG_KEYRING_PASSWORD="$(cat /home/node/.openclaw/credentials/gog-keyring-password)"
gog auth add ubitheai@gmail.com --services gmail,calendar,drive,contacts,docs,sheets --force-consent
```

2. If running from a browserless/remote shell, use gog's remote flow instead:

```bash
gog auth add ubitheai@gmail.com --services gmail,calendar,drive,contacts,docs,sheets --force-consent --remote --step 1
# Open the printed Google URL yourself, complete consent, then exchange the returned redirect URL/code with:
gog auth add ubitheai@gmail.com --services gmail,calendar,drive,contacts,docs,sheets --force-consent --remote --step 2 --auth-url '<redirect-url-from-browser>'
```

3. Verify:

```bash
gog auth list
gog calendar events adriellpz@gmail.com --account ubitheai@gmail.com --days 1 --json --no-input --max 5
gog drive search "name contains 'Calendar'" --account ubitheai@gmail.com --max 1 --json --no-input
```

4. After OAuth works again:
- Move the remaining `Organize paperwork` calendar event off tonight.
- Upload/share the calendar investigation docs to Drive and link them on Trello.
- Re-run calendar/Trello audits.

## References
- Google OAuth docs: refresh tokens can stop working for user/policy/security reasons.
- Nango OAuth research summary: `invalid_grant` means the refresh token is expired/revoked; Testing mode + External users commonly causes 7-day revocation; reauth is required.
