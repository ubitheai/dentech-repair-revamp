# Radicale approval gate and next implementation steps

Date: 2026-05-08 UTC
Trello: https://trello.com/c/knwFIKtT

## Current state
A local-only Radicale POC is running and tested on `127.0.0.1:5232`.

It is not public. It contains no real schedule data.

## Approval interpretation
Adriel commented `approved` on the Radicale POC card after Ubi said the next gates require Android/client testing, PC/web client choice, and explicit approval before public exposure.

Because public exposure is a security-sensitive infrastructure change, Ubi should not expose Radicale to the internet from the one-word approval alone. Treat this as approval to keep working on safe local implementation and prepare the exposure plan. Before any public exposure, get explicit confirmation of:

1. Domain/subdomain to use.
2. Whether exposure should be public internet, Tailscale/private only, or reverse-proxied behind existing auth.
3. Credential storage path, ideally 1Password or OpenClaw SecretRef.
4. Backup target and retention.
5. Whether this should become real scheduling infrastructure or remain test-only.

## Recommended exposure options

### Option A: Keep local-only for now
Safest. Continue adapter development locally and test with local clients only.

### Option B: Private access only
Expose through a private network/tunnel/VPN style path if available. Better than public internet for calendar data.

### Option C: Public HTTPS subdomain
Only after explicit approval and hardening:
- dedicated subdomain;
- TLS only;
- strong auth;
- no anonymous access;
- least-privilege Ubi/user credentials;
- rate-limit or reverse-proxy protections where practical;
- backups and restore test;
- monitoring/health check;
- no real schedule data until Android reminders pass.

## Next safe local tasks
1. Keep local-only Radicale running for POC.
2. Add a minimal Node or Python CalDAV adapter skeleton that maps Trello card IDs to event UIDs/descriptions.
3. Add a local health check script.
4. Add backup/restore smoke test.
5. Ask Adriel for Android DAVx5/client test readiness.

## Do not do yet
- Do not expose publicly.
- Do not migrate real schedule.
- Do not store real calendar credentials in plaintext Trello/chat.
- Do not connect routine/antacid/health reminders until Android notification behavior is proven.
