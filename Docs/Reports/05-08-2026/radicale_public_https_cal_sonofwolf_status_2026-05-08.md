# Radicale public HTTPS status: cal.sonofwolf.org

Date: 2026-05-08 UTC
Trello: https://trello.com/c/knwFIKtT

Adriel requested public HTTPS using `cal.sonofwolf.org`.

## Current state
- Local Radicale POC remains bound to `127.0.0.1:5232`.
- It is not publicly exposed.
- `cal.sonofwolf.org` currently does not resolve in public DNS (`ENOTFOUND` checked 2026-05-08 UTC).
- Parent domain `sonofwolf.org` resolves through Cloudflare IPs, so the likely next step is adding a Cloudflare DNS record.

## Safe interpretation
The request confirms the preferred access model and subdomain, but actual public exposure is external/security-sensitive. Do not expose from this workspace without:
1. DNS/Cloudflare access or a created DNS record for `cal.sonofwolf.org` pointing to the intended host/proxy.
2. A host/reverse proxy target for Radicale.
3. TLS certificate path (Cloudflare proxy/origin cert or Let's Encrypt).
4. Strong auth credentials delivered/stored outside Trello plaintext.
5. Backup/retention decision and restore test.

## Recommended implementation path
1. Create DNS record for `cal.sonofwolf.org`.
2. Run Radicale behind a reverse proxy on the target host, not directly exposed.
3. Enforce HTTPS only.
4. Keep `owner_only` rights and bcrypt htpasswd auth.
5. Add backup job and restore test.
6. Create one harmless test calendar/reminder event for DAVx5 verification.
7. Only after Android reminder test passes, decide whether to connect real schedule automation.

## Blocker
Ubi needs DNS/Cloudflare access or Adriel to create the DNS record, plus the target host/proxy decision, before creating the reachable endpoint.
