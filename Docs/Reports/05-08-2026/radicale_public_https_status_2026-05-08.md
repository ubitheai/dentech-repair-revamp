# Radicale public HTTPS status

Date: 2026-05-08 UTC
Trello: https://trello.com/c/knwFIKtT

## User decision
Adriel approved public HTTPS and suggested:

`cal.sonofwolf.org`

## What Ubi checked
- `cal.sonofwolf.org` currently does not resolve from this runtime.
- `ai.sonofwolf.org` resolves to `134.209.38.222` and is served by Caddy.
- This runtime is inside the OpenClaw container and does not have direct access to the host Caddy service, Docker publish configuration, or Cloudflare/DNS token.
- No `CF_API_TOKEN`, `cloudflared`, `caddy`, or host proxy management tool is available in this container.

## What Ubi prepared
- Caddy snippet: `/home/node/.openclaw/workspace/radicale-poc/deploy/Caddyfile.cal.sonofwolf.org`
- Optional host-container compose: `/home/node/.openclaw/workspace/radicale-poc/deploy/docker-compose.radicale-public.yml`
- Public HTTPS checklist: `/home/node/.openclaw/workspace/radicale-poc/deploy/public_https_checklist.md`

## Current blocker
Cannot complete public HTTPS from inside this runtime without one of:

1. DNS/Cloudflare API access for `sonofwolf.org`, plus host Caddy/Docker access; or
2. Adriel manually creates `A cal.sonofwolf.org -> 134.209.38.222` and applies the Caddy/host service config; or
3. A secure host automation path is provided.

## Safe next step
Provide host/DNS access or manually set DNS/Caddy using the prepared files. After `https://cal.sonofwolf.org` reaches Radicale, Ubi can continue with DAVx5 credential handoff and Android reminder testing.
