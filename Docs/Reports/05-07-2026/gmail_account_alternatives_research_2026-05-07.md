# Ubi Gmail account alternatives if appeal fails

Date: 2026-05-07 UTC

## Goal
Identify practical replacement paths if `ubitheai@gmail.com` is not restored by Google appeal.

## Short recommendation
Prefer a durable assistant identity on a custom domain or managed workspace account, not another fragile free consumer Gmail account.

Best practical options:

1. Google Workspace account on a domain Adriel controls
   - Pros: best compatibility with Google Calendar, Drive, Docs, Sheets, Gmail APIs, service accounts, and possible admin controls.
   - Cons: paid, requires domain/admin setup, still needs careful OAuth/app setup.
   - Fit: strongest if Ubi is meant to keep living inside Google Workspace workflows.

2. Custom-domain email with Fastmail or Zoho Mail
   - Pros: more durable professional identity, standard IMAP/SMTP, custom domain, less tied to a free Gmail account appeal risk.
   - Cons: Google Calendar/Drive/Docs still need separate Google account/service-account path. Gmail API-specific workflows would need redesign.
   - Fit: good for email identity if Calendar/Drive are handled separately.

3. Microsoft 365 account on a custom domain
   - Pros: strong business account model, Graph API, email/calendar/files in one ecosystem.
   - Cons: would require bigger integration changes away from Google tooling.
   - Fit: viable if Adriel wants a more business-managed assistant stack later.

4. Proton/Tuta privacy email
   - Pros: privacy-focused, custom domains on paid plans.
   - Cons: automation/API access is less straightforward for this assistant workflow.
   - Fit: better for human mail privacy than automation-heavy assistant operations.

5. New free Gmail account
   - Pros: fastest and familiar.
   - Cons: repeats the same fragility, appeal/disable risk, OAuth testing/reputation issues, and limited admin controls.
   - Fit: emergency fallback only, not recommended as the durable fix.

## Key design split
Separate identity from integrations:

- Email identity: what address people see, e.g. `ubi@adriel-domain.com`.
- Calendar automation: service account shared to Adriel calendar can handle calendar-only operations.
- Drive/Docs/Sheets: service account can operate on explicitly shared files/folders, but broader user files generally need user OAuth or Workspace delegation.
- Gmail automation: normal consumer Gmail generally needs user OAuth. Workspace domain-wide delegation can be more durable but requires a managed domain/admin setup.

## Action items
1. Decide whether Ubi should use a custom domain identity.
2. If yes, compare Google Workspace vs Fastmail/Zoho vs Microsoft 365 for cost and automation fit.
3. Keep the Calendar service-account path moving separately so scheduling can recover even while Gmail appeal is pending.
4. If the appeal fails, migrate Ubi identity deliberately: update Trello docs, OpenClaw config, Gmail hooks, Drive sharing, and any public contact references.

## Blockers
- Appeal outcome pending.
- Need Adriel decision on custom domain/paid provider before creating accounts or changing identity.
- Do not create new accounts, paid subscriptions, DNS records, recovery settings, or credentials without Adriel approval.
